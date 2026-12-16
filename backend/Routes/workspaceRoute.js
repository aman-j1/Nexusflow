const express = require('express');
const Workspace = require('../modals/workModel');
const Deal = require('../modals/dealModel');
const Contact = require('../modals/contactModel');
const ActivityLog = require('../modals/activityModel');
const User = require('../modals/userModel');
const { ChatMessage, ChatRequest } = require('../modals/chatModel');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const DEFAULT_PLAN_QUOTAS = {
    Starter: {
        maxProperties: 10,
        maxRecords: 100,
        maxCustomObjects: 1,
        maxSpaces: 2,
        maxWorkflows: 2,
        maxFormsAndBots: 2,
        canCreateProperties: true,
        canCreateCustomObjects: true,
        canUsePrivateApps: false,
    },
    Pro: {
        maxProperties: 100,
        maxRecords: 2500,
        maxCustomObjects: 10,
        maxSpaces: 25,
        maxWorkflows: 25,
        maxFormsAndBots: 15,
        canCreateProperties: true,
        canCreateCustomObjects: true,
        canUsePrivateApps: true,
    },
    Enterprise: {
        maxProperties: 1000,
        maxRecords: 50000,
        maxCustomObjects: 100,
        maxSpaces: 250,
        maxWorkflows: 250,
        maxFormsAndBots: 100,
        canCreateProperties: true,
        canCreateCustomObjects: true,
        canUsePrivateApps: true,
    },
};

function getUserPlanLimits(user) {
    const plan = user?.plan || 'Starter';
    const base = DEFAULT_PLAN_QUOTAS[plan] || DEFAULT_PLAN_QUOTAS.Starter;
    return {
        plan,
        ...base,
        canCreateProperties: user?.canCreateProperties !== false && base.canCreateProperties !== false,
        maxProperties: Number(user?.propertyLimit ?? base.maxProperties),
    };
}

// Helper to map Deal MongoDB doc -> Frontend object
function formatDealForClient(doc) {
    return {
        id: doc.clientId,
        _id: doc._id,
        pipelineId: doc.pipelineId,
        title: doc.title,
        company: doc.company,
        contact: doc.contact,
        stage: doc.stage,
        probability: doc.probability,
        followUpDate: doc.followUpDate,
        value: doc.value,
        dealType: doc.dealType,
        priority: doc.priority,
        owner: doc.owner,
        closedLostReason: doc.closedLostReason,
        quoteItems: doc.quoteItems || [],
        customProperties: doc.customProperties || {},
        associatedContactIds: doc.associatedContactIds || [],
        associatedSpaceIds: doc.associatedSpaceIds || [],
        associatedTaskIds: doc.associatedTaskIds || [],
        createdAt: doc.createdAtStr || (doc.createdAt ? doc.createdAt.toISOString().split('T')[0] : ''),
    };
}

// Helper to map Contact MongoDB doc -> Frontend object
function formatContactForClient(doc) {
    return {
        id: doc.clientId,
        _id: doc._id,
        name: doc.name,
        company: doc.company,
        title: doc.title,
        email: doc.email,
        phone: doc.phone,
        source: doc.source,
        score: doc.score,
        lifecycleStage: doc.lifecycleStage,
        leadStatus: doc.leadStatus,
        owner: doc.owner,
        customFields: doc.customFields || doc.customProperties || {},
        customProperties: doc.customProperties || doc.customFields || {},
        associatedDealIds: doc.associatedDealIds || [],
        associatedSpaceIds: doc.associatedSpaceIds || [],
        associatedTaskIds: doc.associatedTaskIds || [],
        createdAt: doc.createdAtStr || (doc.createdAt ? doc.createdAt.toISOString().split('T')[0] : ''),
    };
}

// GET /api/workspace — Fetch isolated workspace + separate Deal & Contact collections
router.get('/', requireAuth, async (req, res) => {
    try {
        let [ws, dealDocs, contactDocs] = await Promise.all([
            Workspace.findOne({ ownerId: req.user._id }),
            Deal.find({ ownerId: req.user._id }).sort({ createdAt: -1 }),
            Contact.find({ ownerId: req.user._id }).sort({ createdAt: -1 }),
        ]);

        if (!ws) {
            ws = await Workspace.create({ ownerId: req.user._id });
        }

        const limits = getUserPlanLimits(req.user);

        return res.json({
            spaces: ws.spaces,
            companies: ws.companies || [],
            orders: ws.orders || [],
            deals: dealDocs.map(formatDealForClient),
            contacts: contactDocs.map(formatContactForClient),
            tasks: ws.tasks,
            timeLogs: ws.timeLogs,
            pipelines: ws.pipelines,
            activePipelineId: ws.activePipelineId,
            timelines: ws.timelines,
            workflows: ws.workflows,
            auditLogs: ws.auditLogs,
            layoutOrders: ws.layoutOrders,
            propertySchemas: ws.propertySchemas || { contact: [], deal: [], company: [], order: [], space: [], task: [] },
            formLayouts: ws.formLayouts || { deal: [], contact: [], company: [], order: [] },
            chatbots: ws.chatbots || [],
            inboxMessages: ws.inboxMessages || [],
            forms: ws.forms || [],
            privateApps: ws.privateApps || [],
            customObjects: ws.customObjects || [],
            customObjectRecords: ws.customObjectRecords || {},
            userPermissions: {
                ...limits,
                propertyLimit: limits.maxProperties,
            },
            updatedAt: ws.updatedAt,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// PUT /api/workspace — Sync Workspace, Deals collection & Contacts collection
router.put('/', requireAuth, async (req, res) => {
    try {
        const {
            spaces,
            companies,
            orders,
            deals,
            contacts,
            tasks,
            timeLogs,
            pipelines,
            activePipelineId,
            timelines,
            workflows,
            auditLogs,
            layoutOrders,
            propertySchemas,
            formLayouts,
            chatbots,
            inboxMessages,
            forms,
            privateApps,
            customObjects,
            customObjectRecords,
            activityNote,
        } = req.body;

        const limits = getUserPlanLimits(req.user);
        const existingWs = await Workspace.findOne({ ownerId: req.user._id });

        // Enforce Property Creation Access & Plan Property Cap
        if (propertySchemas && typeof propertySchemas === 'object') {
            const totalNewProps = Object.values(propertySchemas).reduce(
                (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
                0
            );
            const totalExistingProps = Object.values(existingWs?.propertySchemas || {}).reduce(
                (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
                0
            );

            if (totalNewProps > totalExistingProps) {
                if (!limits.canCreateProperties) {
                    return res.status(403).json({
                        error: 'Property creation access is disabled for your account. Contact your Super Admin.',
                    });
                }
                if (totalNewProps > limits.maxProperties) {
                    return res.status(403).json({
                        error: `${limits.plan} plan allows a maximum of ${limits.maxProperties} total properties. Upgrade your plan to add more.`,
                    });
                }
            }
        }

        // Enforce Custom Objects Limit per Plan
        if (Array.isArray(customObjects) && customObjects.length > (existingWs?.customObjects || []).length) {
            if (!limits.canCreateCustomObjects || customObjects.length > limits.maxCustomObjects) {
                return res.status(403).json({
                    error: `${limits.plan} plan allows up to ${limits.maxCustomObjects} Custom Object(s). Upgrade your plan for more.`,
                });
            }
        }

        // Enforce Total CRM Records Limit per Plan
        const totalIncomingRecords =
            (Array.isArray(contacts) ? contacts.length : 0) +
            (Array.isArray(deals) ? deals.length : 0) +
            (Array.isArray(companies) ? companies.length : 0) +
            (Array.isArray(orders) ? orders.length : 0);
        if (totalIncomingRecords > limits.maxRecords) {
            return res.status(403).json({
                error: `${limits.plan} plan allows up to ${limits.maxRecords} total CRM records.`,
            });
        }

        // 1. Update Workspace document
        const ws = await Workspace.findOneAndUpdate(
            { ownerId: req.user._id },
            {
                ...(Array.isArray(spaces) && { spaces }),
                ...(Array.isArray(companies) && { companies }),
                ...(Array.isArray(orders) && { orders }),
                ...(Array.isArray(tasks) && { tasks }),
                ...(Array.isArray(timeLogs) && { timeLogs }),
                ...(Array.isArray(pipelines) && { pipelines }),
                ...(typeof activePipelineId === 'string' && { activePipelineId }),
                ...(timelines && typeof timelines === 'object' && { timelines }),
                ...(Array.isArray(workflows) && { workflows }),
                ...(Array.isArray(auditLogs) && { auditLogs }),
                ...(layoutOrders && typeof layoutOrders === 'object' && { layoutOrders }),
                ...(propertySchemas && typeof propertySchemas === 'object' && { propertySchemas }),
                ...(formLayouts && typeof formLayouts === 'object' && { formLayouts }),
                ...(Array.isArray(chatbots) && { chatbots }),
                ...(Array.isArray(inboxMessages) && { inboxMessages }),
                ...(Array.isArray(forms) && { forms }),
                ...(Array.isArray(privateApps) && { privateApps }),
                ...(Array.isArray(customObjects) && { customObjects }),
                ...(customObjectRecords && typeof customObjectRecords === 'object' && { customObjectRecords }),
            },
            { new: true, upsert: true }
        );

        // 2. Sync Deals into dedicated `deals` MongoDB collection
        if (Array.isArray(deals)) {
            const keepDealIds = deals.map((d) => String(d.id));
            await Deal.deleteMany({ ownerId: req.user._id, clientId: { $nin: keepDealIds } });

            if (deals.length > 0) {
                const dealOps = deals.map((d) => ({
                    updateOne: {
                        filter: { ownerId: req.user._id, clientId: String(d.id) },
                        update: {
                            $set: {
                                ownerId: req.user._id,
                                clientId: String(d.id),
                                pipelineId: d.pipelineId || 'pipe_b2b',
                                title: d.title || 'Untitled Deal',
                                company: d.company || '',
                                contact: d.contact || '',
                                stage: d.stage || 'New Lead',
                                probability: Number(d.probability ?? 60),
                                followUpDate: d.followUpDate || '',
                                value: Number(d.value || 0),
                                dealType: d.dealType || 'New Business',
                                priority: d.priority || 'High',
                                owner: d.owner || req.user.name,
                                closedLostReason: d.closedLostReason || '',
                                quoteItems: Array.isArray(d.quoteItems) ? d.quoteItems : [],
                                customProperties: d.customProperties || {},
                                associatedContactIds: Array.isArray(d.associatedContactIds) ? d.associatedContactIds : [],
                                associatedSpaceIds: Array.isArray(d.associatedSpaceIds) ? d.associatedSpaceIds : [],
                                associatedTaskIds: Array.isArray(d.associatedTaskIds) ? d.associatedTaskIds : [],
                                createdAtStr: d.createdAt || '',
                            },
                        },
                        upsert: true,
                    },
                }));
                await Deal.bulkWrite(dealOps);
            }
        }

        // 3. Sync Contacts into dedicated `contacts` MongoDB collection
        if (Array.isArray(contacts)) {
            const keepContactIds = contacts.map((c) => String(c.id));
            await Contact.deleteMany({ ownerId: req.user._id, clientId: { $nin: keepContactIds } });

            if (contacts.length > 0) {
                const contactOps = contacts.map((c) => ({
                    updateOne: {
                        filter: { ownerId: req.user._id, clientId: String(c.id) },
                        update: {
                            $set: {
                                ownerId: req.user._id,
                                clientId: String(c.id),
                                name: c.name || 'Unnamed Contact',
                                company: c.company || '',
                                title: c.title || 'Contact',
                                email: (c.email || '').toLowerCase(),
                                phone: c.phone || '',
                                source: c.source || 'Web Form',
                                score: Number(c.score ?? 75),
                                lifecycleStage: c.lifecycleStage || 'Lead',
                                leadStatus: c.leadStatus || 'Open',
                                owner: c.owner || req.user.name,
                                customFields: c.customFields || c.customProperties || {},
                                customProperties: c.customProperties || c.customFields || {},
                                associatedDealIds: Array.isArray(c.associatedDealIds) ? c.associatedDealIds : [],
                                associatedSpaceIds: Array.isArray(c.associatedSpaceIds) ? c.associatedSpaceIds : [],
                                associatedTaskIds: Array.isArray(c.associatedTaskIds) ? c.associatedTaskIds : [],
                                createdAtStr: c.createdAt || '',
                            },
                        },
                        upsert: true,
                    },
                }));
                await Contact.bulkWrite(contactOps);
            }
        }

        if (activityNote) {
            await ActivityLog.log(req.user.email, 'Workspace', activityNote, req.user._id);
        }

        return res.json({ ok: true, updatedAt: ws.updatedAt });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/deals — Direct Deals list endpoint
router.get('/deals', requireAuth, async (req, res) => {
    try {
        const deals = await Deal.find({ ownerId: req.user._id }).sort({ createdAt: -1 });
        return res.json({ deals: deals.map(formatDealForClient) });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/contacts — Direct Contacts list endpoint
router.get('/contacts', requireAuth, async (req, res) => {
    try {
        const contacts = await Contact.find({ ownerId: req.user._id }).sort({ createdAt: -1 });
        return res.json({ contacts: contacts.map(formatContactForClient) });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/forms/public/:formId — Public form schema fetch for external websites
router.get('/forms/public/:formId', async (req, res) => {
    try {
        const { formId } = req.params;
        const ws = await Workspace.findOne({ 'forms.id': formId });
        if (!ws) return res.status(404).json({ error: 'Form not found.' });
        const form = (ws.forms || []).find((f) => f.id === formId);
        if (!form || form.status === 'Draft') {
            return res.status(404).json({ error: 'Form is inactive or not published.' });
        }
        return res.json({
            id: form.id,
            name: form.name,
            submitButtonText: form.submitButtonText || 'Submit',
            successMessage: form.successMessage || 'Thank you! Your submission has been received.',
            fields: form.fields || [],
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/forms/public/:formId/submit — Public endpoint that creates/merges a Contact in MongoDB
router.post('/forms/public/:formId/submit', async (req, res) => {
    try {
        const { formId } = req.params;
        const ws = await Workspace.findOne({ 'forms.id': formId });
        if (!ws) return res.status(404).json({ error: 'Form not found.' });

        const form = (ws.forms || []).find((f) => f.id === formId);
        if (!form) return res.status(404).json({ error: 'Form not found.' });

        const payload = req.body || {};
        const standardKeys = new Set(['name', 'email', 'phone', 'company', 'title', 'lifecycleStage', 'leadStatus', 'source', 'score']);
        const customFields = {};

        Object.entries(payload).forEach(([k, v]) => {
            if (!standardKeys.has(k) && v !== undefined && v !== '') {
                customFields[k] = v;
            }
        });

        const email = String(payload.email || '').trim().toLowerCase();
        const phone = String(payload.phone || '').trim();
        const name = String(payload.name || email.split('@')[0] || 'Website Lead').trim();
        const company = String(payload.company || '').trim();
        const todayStr = new Date().toISOString().split('T')[0];

        let existing = null;
        if (email) {
            existing = await Contact.findOne({ ownerId: ws.ownerId, email });
        } else if (phone) {
            existing = await Contact.findOne({ ownerId: ws.ownerId, phone });
        }

        let contactDoc;
        if (existing) {
            existing.name = name || existing.name;
            existing.company = company || existing.company;
            existing.phone = phone || existing.phone;
            existing.title = payload.title || existing.title;
            existing.customFields = { ...(existing.customFields || {}), ...customFields };
            existing.customProperties = { ...(existing.customProperties || {}), ...customFields };
            existing.score = Math.min(100, Number(existing.score || 60) + 10);
            contactDoc = await existing.save();
        } else {
            const clientId = 'ld_form_' + Date.now();
            contactDoc = await Contact.create({
                ownerId: ws.ownerId,
                clientId,
                name,
                company: company || 'Inbound Web Lead',
                title: payload.title || 'Contact',
                email,
                phone,
                source: `Form: ${form.name}`,
                score: Number(payload.score || 80),
                lifecycleStage: payload.lifecycleStage || 'Lead',
                leadStatus: 'New',
                owner: 'Workspace Member',
                customFields,
                customProperties: customFields,
                createdAtStr: todayStr,
            });
        }

        // Increment submission counter & record activity timeline on the contact
        form.submissions = Number(form.submissions || 0) + 1;
        const timelineKey = `lead_${contactDoc.clientId}`;
        const timelines = ws.timelines || {};
        timelines[timelineKey] = timelines[timelineKey] || [];
        timelines[timelineKey].unshift({
            id: 'tl_form_' + Date.now(),
            channel: 'Note',
            note: `[Form Submission: ${form.name}] Submitted fields: ${JSON.stringify(payload)}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + todayStr,
        });

        const auditLogs = Array.isArray(ws.auditLogs) ? ws.auditLogs : [];
        auditLogs.unshift({
            id: 'aud_form_' + Date.now(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + todayStr,
            actor: email || 'Public Form Visitor',
            entityType: 'Form',
            action: 'FORM_SUBMITTED',
            details: `Form "${form.name}" created/updated contact "${name}"`,
        });

        ws.markModified('forms');
        ws.markModified('timelines');
        ws.markModified('auditLogs');
        await ws.save();

        await ActivityLog.log(email || 'Public Visitor', 'Marketing Form', `Submitted form "${form.name}" → Contact "${name}"`, ws.ownerId);

        return res.status(201).json({
            ok: true,
            message: form.successMessage || 'Thank you! Your submission has been received.',
            contact: formatContactForClient(contactDoc),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// ==================== PRIVATE APP SCOPED EXTERNAL API MIDDLEWARE ====================
function requirePrivateAppScope(requiredScope) {
    return async (req, res, next) => {
        try {
            const authHeader = req.headers.authorization || '';
            const token = authHeader.startsWith('Bearer ')
                ? authHeader.slice(7).trim()
                : (req.headers['x-api-key'] || '').trim();

            if (!token) {
                return res.status(401).json({ error: 'Missing Private App Access Token in Authorization: Bearer <token> header.' });
            }

            const ws = await Workspace.findOne({ 'privateApps.token': token });
            if (!ws) {
                return res.status(401).json({ error: 'Invalid or revoked Private App Access Token.' });
            }

            const app = (ws.privateApps || []).find((a) => a.token === token);
            if (!app || app.status === 'Revoked') {
                return res.status(403).json({ error: 'Private App token has been revoked.' });
            }

            const scopes = Array.isArray(app.scopes) ? app.scopes : [];
            if (requiredScope && !scopes.includes(requiredScope)) {
                return res.status(403).json({
                    error: `Insufficient scope. Token "${app.name}" lacks required scope: "${requiredScope}".`,
                    grantedScopes: scopes,
                });
            }

            app.lastUsedAt = new Date().toISOString();
            ws.markModified('privateApps');
            await ws.save();

            req.privateApp = app;
            req.workspace = ws;
            next();
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    };
}

// GET /api/workspace/v3/objects/contacts — Requires `crm.objects.contacts.read`
router.get('/v3/objects/contacts', requirePrivateAppScope('crm.objects.contacts.read'), async (req, res) => {
    try {
        const contacts = await Contact.find({ ownerId: req.workspace.ownerId }).sort({ createdAt: -1 });
        return res.json({
            app: req.privateApp.name,
            scopeUsed: 'crm.objects.contacts.read',
            total: contacts.length,
            results: contacts.map(formatContactForClient),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/v3/objects/contacts — Requires `crm.objects.contacts.write`
router.post('/v3/objects/contacts', requirePrivateAppScope('crm.objects.contacts.write'), async (req, res) => {
    try {
        const { name, email, phone, company, title, customProperties = {} } = req.body || {};
        if (!name && !email) {
            return res.status(400).json({ error: 'Contact name or email is required.' });
        }
        const clientId = 'ld_api_' + Date.now();
        const doc = await Contact.create({
            ownerId: req.workspace.ownerId,
            clientId,
            name: (name || email.split('@')[0]).trim(),
            email: (email || '').trim().toLowerCase(),
            phone: (phone || '').trim(),
            company: (company || '').trim(),
            title: (title || 'API Contact').trim(),
            source: `Private App: ${req.privateApp.name}`,
            customFields: customProperties,
            customProperties,
            createdAtStr: new Date().toISOString().split('T')[0],
        });
        return res.status(201).json({
            ok: true,
            app: req.privateApp.name,
            scopeUsed: 'crm.objects.contacts.write',
            contact: formatContactForClient(doc),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/v3/objects/deals — Requires `crm.objects.deals.read`
router.get('/v3/objects/deals', requirePrivateAppScope('crm.objects.deals.read'), async (req, res) => {
    try {
        const deals = await Deal.find({ ownerId: req.workspace.ownerId }).sort({ createdAt: -1 });
        return res.json({
            app: req.privateApp.name,
            scopeUsed: 'crm.objects.deals.read',
            total: deals.length,
            results: deals.map(formatDealForClient),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/v3/objects/deals — Requires `crm.objects.deals.write`
router.post('/v3/objects/deals', requirePrivateAppScope('crm.objects.deals.write'), async (req, res) => {
    try {
        const { title, company, value = 0, stage = 'New Lead', customProperties = {} } = req.body || {};
        if (!title) return res.status(400).json({ error: 'Deal title is required.' });
        const clientId = 'dl_api_' + Date.now();
        const doc = await Deal.create({
            ownerId: req.workspace.ownerId,
            clientId,
            title: title.trim(),
            company: (company || '').trim(),
            value: Number(value),
            stage,
            customProperties,
            createdAtStr: new Date().toISOString().split('T')[0],
        });
        return res.status(201).json({
            ok: true,
            app: req.privateApp.name,
            scopeUsed: 'crm.objects.deals.write',
            deal: formatDealForClient(doc),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/v3/objects/companies — Requires `crm.objects.companies.read`
router.get('/v3/objects/companies', requirePrivateAppScope('crm.objects.companies.read'), async (req, res) => {
    try {
        const results = req.workspace.companies || [];
        return res.json({
            app: req.privateApp.name,
            scopeUsed: 'crm.objects.companies.read',
            total: results.length,
            results,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/v3/objects/companies — Requires `crm.objects.companies.write`
router.post('/v3/objects/companies', requirePrivateAppScope('crm.objects.companies.write'), async (req, res) => {
    try {
        const { name, domain = '', industry = '', lifecycleStage = 'Lead', city = '', country = 'India', customProperties = {} } = req.body || {};
        if (!name) return res.status(400).json({ error: 'Company name is required.' });
        const company = {
            id: 'cmp_api_' + Date.now(),
            name: name.trim(),
            domain: domain.trim().toLowerCase(),
            industry: industry.trim(),
            lifecycleStage,
            leadStatus: 'New',
            city: city.trim(),
            country: country.trim(),
            owner: 'API Integration',
            customProperties,
            associatedContactIds: [],
            associatedDealIds: [],
            associatedOrderIds: [],
            createdAt: new Date().toISOString().split('T')[0],
        };
        req.workspace.companies = [company, ...(req.workspace.companies || [])];
        req.workspace.markModified('companies');
        await req.workspace.save();
        return res.status(201).json({ ok: true, app: req.privateApp.name, scopeUsed: 'crm.objects.companies.write', company });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/v3/objects/orders — Requires `crm.objects.orders.read`
router.get('/v3/objects/orders', requirePrivateAppScope('crm.objects.orders.read'), async (req, res) => {
    try {
        const results = req.workspace.orders || [];
        return res.json({
            app: req.privateApp.name,
            scopeUsed: 'crm.objects.orders.read',
            total: results.length,
            results,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/v3/objects/orders — Requires `crm.objects.orders.write`
router.post('/v3/objects/orders', requirePrivateAppScope('crm.objects.orders.write'), async (req, res) => {
    try {
        const { title, stage = 'Open', totalAmount = 0, subtotal, customProperties = {} } = req.body || {};
        if (!title) return res.status(400).json({ error: 'Order title is required.' });
        const order = {
            id: 'ord_api_' + Date.now(),
            title: title.trim(),
            stage,
            pipelineName: 'Order Pipeline',
            subtotal: Number(subtotal ?? totalAmount),
            discount: 0,
            tax: 0,
            shipping: 0,
            totalAmount: Number(totalAmount),
            recordSource: `Private App: ${req.privateApp.name}`,
            owner: 'API Integration',
            customProperties,
            associatedContactIds: [],
            associatedCompanyIds: [],
            associatedDealIds: [],
            createdAt: new Date().toISOString().split('T')[0],
        };
        req.workspace.orders = [order, ...(req.workspace.orders || [])];
        req.workspace.markModified('orders');
        await req.workspace.save();
        return res.status(201).json({ ok: true, app: req.privateApp.name, scopeUsed: 'crm.objects.orders.write', order });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/v3/objects/spaces — Requires `crm.objects.spaces.read`
router.get('/v3/objects/spaces', requirePrivateAppScope('crm.objects.spaces.read'), async (req, res) => {
    try {
        const results = req.workspace.spaces || [];
        return res.json({
            app: req.privateApp.name,
            scopeUsed: 'crm.objects.spaces.read',
            total: results.length,
            results,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/v3/objects/spaces — Requires `crm.objects.spaces.write`
router.post('/v3/objects/spaces', requirePrivateAppScope('crm.objects.spaces.write'), async (req, res) => {
    try {
        const { name, code, desc = '', color = '#0d9488', icon = 'folder' } = req.body || {};
        if (!name) return res.status(400).json({ error: 'Space name is required.' });
        const space = {
            id: 'sp_api_' + Date.now(),
            name: name.trim(),
            code: (code || name.trim().slice(0, 3)).toUpperCase(),
            desc: desc.trim(),
            color,
            icon,
        };
        req.workspace.spaces = [...(req.workspace.spaces || []), space];
        req.workspace.markModified('spaces');
        await req.workspace.save();
        return res.status(201).json({ ok: true, app: req.privateApp.name, scopeUsed: 'crm.objects.spaces.write', space });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/v3/objects/tasks — Requires `crm.objects.tasks.read`
router.get('/v3/objects/tasks', requirePrivateAppScope('crm.objects.tasks.read'), async (req, res) => {
    try {
        const results = req.workspace.tasks || [];
        return res.json({
            app: req.privateApp.name,
            scopeUsed: 'crm.objects.tasks.read',
            total: results.length,
            results,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/v3/objects/tasks — Requires `crm.objects.tasks.write`
router.post('/v3/objects/tasks', requirePrivateAppScope('crm.objects.tasks.write'), async (req, res) => {
    try {
        const { title, spaceId, status = 'To Do', priority = 'Medium', dueDate, estHours = 2, notes = '' } = req.body || {};
        if (!title) return res.status(400).json({ error: 'Task title is required.' });
        const targetSpaceId = spaceId || (req.workspace.spaces || [])[0]?.id || '';
        const task = {
            id: 'tk_api_' + Date.now(),
            key: 'TSK-' + (101 + (req.workspace.tasks || []).length),
            spaceId: targetSpaceId,
            type: 'Task',
            title: title.trim(),
            status,
            priority,
            dueDate: dueDate || new Date().toISOString().split('T')[0],
            estHours: Number(estHours),
            notes,
        };
        req.workspace.tasks = [task, ...(req.workspace.tasks || [])];
        req.workspace.markModified('tasks');
        await req.workspace.save();
        return res.status(201).json({ ok: true, app: req.privateApp.name, scopeUsed: 'crm.objects.tasks.write', task });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/v3/objects/custom/:objectKey — Requires `crm.objects.custom.read`
router.get('/v3/objects/custom/:objectKey', requirePrivateAppScope('crm.objects.custom.read'), async (req, res) => {
    try {
        const { objectKey } = req.params;
        const records = (req.workspace.customObjectRecords || {})[objectKey] || [];
        return res.json({
            app: req.privateApp.name,
            objectKey,
            scopeUsed: 'crm.objects.custom.read',
            total: records.length,
            results: records,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/v3/objects/custom/:objectKey — Requires `crm.objects.custom.write`
router.post('/v3/objects/custom/:objectKey', requirePrivateAppScope('crm.objects.custom.write'), async (req, res) => {
    try {
        const { objectKey } = req.params;
        const payload = req.body || {};
        const todayStr = new Date().toISOString().split('T')[0];
        const record = {
            id: 'cor_api_' + Date.now(),
            ...payload,
            createdAt: todayStr,
            associatedContactIds: Array.isArray(payload.associatedContactIds) ? payload.associatedContactIds : [],
            associatedCompanyIds: Array.isArray(payload.associatedCompanyIds) ? payload.associatedCompanyIds : [],
            associatedDealIds: Array.isArray(payload.associatedDealIds) ? payload.associatedDealIds : [],
            associatedOrderIds: Array.isArray(payload.associatedOrderIds) ? payload.associatedOrderIds : [],
            associatedSpaceIds: Array.isArray(payload.associatedSpaceIds) ? payload.associatedSpaceIds : [],
            associatedTaskIds: Array.isArray(payload.associatedTaskIds) ? payload.associatedTaskIds : [],
        };
        const allRecords = req.workspace.customObjectRecords || {};
        allRecords[objectKey] = [record, ...(allRecords[objectKey] || [])];
        req.workspace.customObjectRecords = allRecords;
        req.workspace.markModified('customObjectRecords');
        await req.workspace.save();
        return res.status(201).json({
            ok: true,
            app: req.privateApp.name,
            objectKey,
            scopeUsed: 'crm.objects.custom.write',
            record,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// ==================== MULTI-USER LIVE TEAM CHAT ENDPOINTS ====================
// GET /api/workspace/chat/users — Fetch all database users with role 'Member' + connection status
router.get('/chat/users', requireAuth, async (req, res) => {
    try {
        const myId = String(req.user._id);
        const [allMembers, requests] = await Promise.all([
            User.find({
                role: { $regex: /^\s*member\s*$/i },
                status: { $ne: 'Suspended' },
            }).sort({ name: 1 }),
            ChatRequest.find({
                $or: [{ senderId: req.user._id }, { recipientId: req.user._id }],
            }),
        ]);

        const otherMembers = allMembers.filter((u) => String(u._id) !== myId);

        const requestByPeerId = new Map();
        requests.forEach((r) => {
            const sId = String(r.senderId);
            const rId = String(r.recipientId);
            const peerId = sId === myId ? rId : sId;
            let relation = r.status;
            if (r.status === 'pending') {
                relation = sId === myId ? 'pending_sent' : 'pending_received';
            }
            requestByPeerId.set(peerId, {
                requestId: String(r._id),
                relation,
                status: r.status,
            });
        });

        return res.json({
            totalMembersInDb: allMembers.length,
            currentUserId: myId,
            users: otherMembers.map((u) => {
                const uid = String(u._id);
                const rel = requestByPeerId.get(uid) || { requestId: null, relation: 'none', status: 'none' };
                return {
                    id: uid,
                    name: u.name,
                    email: u.email,
                    role: u.role,
                    dept: u.dept || 'Operations',
                    avatarColor: u.avatarColor || '#0d9488',
                    avatarUrl: u.avatarUrl || '',
                    lastLoginAt: u.lastLoginAt,
                    requestId: rel.requestId,
                    relation: rel.relation,
                    connectionStatus: rel.status,
                };
            }),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/chat/requests — Send a chat connection request to a Member user
router.post('/chat/requests', requireAuth, async (req, res) => {
    try {
        const { recipientId } = req.body || {};
        if (!recipientId) return res.status(400).json({ error: 'recipientId is required.' });

        const target = await User.findById(recipientId);
        if (!target || String(target._id) === String(req.user._id)) {
            return res.status(404).json({ error: 'Target member not found.' });
        }

        let existing = await ChatRequest.findOne({
            $or: [
                { senderId: req.user._id, recipientId: target._id },
                { senderId: target._id, recipientId: req.user._id },
            ],
        });

        if (existing) {
            if (existing.status === 'declined') {
                existing.senderId = req.user._id;
                existing.senderName = req.user.name;
                existing.senderEmail = req.user.email;
                existing.senderColor = req.user.avatarColor || '#0d9488';
                existing.recipientId = target._id;
                existing.recipientName = target.name;
                existing.recipientEmail = target.email;
                existing.status = 'pending';
                await existing.save();
            }
            return res.json({ ok: true, request: existing });
        }

        const created = await ChatRequest.create({
            senderId: req.user._id,
            senderName: req.user.name,
            senderEmail: req.user.email,
            senderColor: req.user.avatarColor || '#0d9488',
            recipientId: target._id,
            recipientName: target.name,
            recipientEmail: target.email,
            status: 'pending',
        });

        return res.status(201).json({ ok: true, request: created });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// PATCH /api/workspace/chat/requests/:requestId — Accept or decline an incoming chat request
router.patch('/chat/requests/:requestId', requireAuth, async (req, res) => {
    try {
        const { action } = req.body || {}; // 'accept' | 'decline'
        const chatReq = await ChatRequest.findById(req.params.requestId);
        if (!chatReq) return res.status(404).json({ error: 'Chat request not found.' });

        if (String(chatReq.recipientId) !== String(req.user._id)) {
            return res.status(403).json({ error: 'Only the recipient can accept or decline this request.' });
        }

        chatReq.status = action === 'decline' ? 'declined' : 'accepted';
        await chatReq.save();
        return res.json({ ok: true, request: chatReq });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/chat/messages?peerId=ALL|<userId> — Fetch channel or 1-on-1 DM messages
router.get('/chat/messages', requireAuth, async (req, res) => {
    try {
        const myId = String(req.user._id);
        const peerId = String(req.query.peerId || 'ALL');
        let query;
        if (peerId === 'ALL') {
            query = { recipientId: 'ALL' };
        } else {
            query = {
                $or: [
                    { senderId: req.user._id, recipientId: peerId },
                    { senderId: peerId, recipientId: myId },
                ],
            };
        }
        const messages = await ChatMessage.find(query).sort({ createdAt: 1 }).limit(120);
        return res.json({
            messages: messages.map((m) => ({
                id: String(m._id),
                senderId: String(m.senderId),
                senderName: m.senderName,
                senderEmail: m.senderEmail,
                senderColor: m.senderColor,
                recipientId: m.recipientId,
                recipientName: m.recipientName,
                text: m.text,
                createdAt: m.createdAt,
            })),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/chat/messages — Send a live message to #general-team or an accepted Member
router.post('/chat/messages', requireAuth, async (req, res) => {
    try {
        const { recipientId = 'ALL', recipientName = 'General Team', text } = req.body || {};
        if (!text || !String(text).trim()) {
            return res.status(400).json({ error: 'Message text is required.' });
        }

        if (String(recipientId) !== 'ALL') {
            const accepted = await ChatRequest.findOne({
                status: 'accepted',
                $or: [
                    { senderId: req.user._id, recipientId: String(recipientId) },
                    { senderId: String(recipientId), recipientId: req.user._id },
                ],
            });
            if (!accepted) {
                return res.status(403).json({ error: 'Chat request must be accepted before messaging this member.' });
            }
        }

        const msg = await ChatMessage.create({
            senderId: req.user._id,
            senderName: req.user.name,
            senderEmail: req.user.email,
            senderColor: req.user.avatarColor || '#0d9488',
            recipientId: String(recipientId),
            recipientName: String(recipientName),
            text: String(text).trim(),
            readBy: [String(req.user._id)],
        });
        return res.status(201).json({
            message: {
                id: String(msg._id),
                senderId: String(msg.senderId),
                senderName: msg.senderName,
                senderEmail: msg.senderEmail,
                senderColor: msg.senderColor,
                recipientId: msg.recipientId,
                recipientName: msg.recipientName,
                text: msg.text,
                createdAt: msg.createdAt,
            },
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/chat/inbox — Fetch visitor messages coming from embedded chatbot widgets
router.get('/chat/inbox', requireAuth, async (req, res) => {
    try {
        const messages = await ChatMessage.find({ channel: 'inbox' }).sort({ createdAt: 1 }).limit(300);
        return res.json({
            messages: messages.map((m) => ({
                id: String(m._id),
                visitorId: m.visitorId || String(m.senderId),
                visitorName: m.visitorName || m.senderName || 'Website Visitor',
                visitorEmail: m.visitorEmail || m.senderEmail || '',
                widgetId: m.widgetId || '',
                widgetName: m.widgetName || 'Website Chatbot',
                direction: m.direction || 'visitor',
                chatStatus: m.chatStatus || 'active',
                senderId: String(m.senderId),
                senderName: m.senderName,
                senderColor: m.senderColor || '#0d9488',
                recipientId: m.recipientId || 'INBOX',
                text: m.text,
                createdAt: m.createdAt,
            })),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/chat/inbox/reply — Agent replies to a chatbot visitor thread in Inbox
router.post('/chat/inbox/reply', requireAuth, async (req, res) => {
    try {
        const { visitorId, visitorName, visitorEmail, widgetId, widgetName, text } = req.body || {};
        if (!visitorId || !text || !String(text).trim()) {
            return res.status(400).json({ error: 'visitorId and reply text are required.' });
        }
        const msg = await ChatMessage.create({
            senderId: req.user._id,
            senderName: req.user.name,
            senderEmail: req.user.email,
            senderColor: req.user.avatarColor || '#0d9488',
            channel: 'inbox',
            direction: 'agent',
            chatStatus: 'active',
            visitorId: String(visitorId),
            visitorName: String(visitorName || 'Website Visitor'),
            visitorEmail: String(visitorEmail || ''),
            widgetId: String(widgetId || ''),
            widgetName: String(widgetName || 'Website Chatbot'),
            recipientId: String(visitorId),
            recipientName: String(visitorName || 'Website Visitor'),
            text: String(text).trim(),
            readBy: [String(req.user._id)],
        });
        return res.status(201).json({
            message: {
                id: String(msg._id),
                visitorId: msg.visitorId,
                visitorName: msg.visitorName,
                visitorEmail: msg.visitorEmail,
                widgetId: msg.widgetId,
                widgetName: msg.widgetName,
                direction: msg.direction,
                chatStatus: msg.chatStatus,
                senderId: String(msg.senderId),
                senderName: msg.senderName,
                senderColor: msg.senderColor,
                recipientId: msg.recipientId,
                text: msg.text,
                createdAt: msg.createdAt,
            },
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/chat/inbox/end — End a chatbot visitor conversation and notify the widget
router.post('/chat/inbox/end', requireAuth, async (req, res) => {
    try {
        const { visitorId, visitorName, visitorEmail, widgetId, widgetName } = req.body || {};
        if (!visitorId) {
            return res.status(400).json({ error: 'visitorId is required.' });
        }
        const vId = String(visitorId);
        await ChatMessage.updateMany(
            { channel: 'inbox', visitorId: vId },
            { $set: { chatStatus: 'ended' } }
        );

        const endMessageText = 'Chat ended. Happy to serve you, do let us know if anything happens.';
        const sysMsg = await ChatMessage.create({
            senderId: req.user._id,
            senderName: req.user.name || 'Support Team',
            senderEmail: req.user.email,
            senderColor: '#0d9488',
            channel: 'inbox',
            direction: 'system',
            chatStatus: 'ended',
            visitorId: vId,
            visitorName: String(visitorName || 'Website Visitor'),
            visitorEmail: String(visitorEmail || ''),
            widgetId: String(widgetId || ''),
            widgetName: String(widgetName || 'Website Chatbot'),
            recipientId: vId,
            recipientName: String(visitorName || 'Website Visitor'),
            text: endMessageText,
            readBy: [String(req.user._id)],
        });

        return res.json({
            ok: true,
            chatStatus: 'ended',
            message: {
                id: String(sysMsg._id),
                visitorId: sysMsg.visitorId,
                visitorName: sysMsg.visitorName,
                visitorEmail: sysMsg.visitorEmail,
                widgetId: sysMsg.widgetId,
                widgetName: sysMsg.widgetName,
                direction: sysMsg.direction,
                chatStatus: sysMsg.chatStatus,
                text: sysMsg.text,
                createdAt: sysMsg.createdAt,
            },
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/chat/widget/:widgetId/messages — Public visitor message history + agent/end messages
router.get('/chat/widget/:widgetId/messages', async (req, res) => {
    try {
        const { widgetId } = req.params;
        const visitorId = String(req.query.visitorId || '').trim();
        if (!visitorId) {
            return res.json({ messages: [], chatStatus: 'active' });
        }
        const docs = await ChatMessage.find({
            channel: 'inbox',
            widgetId: String(widgetId),
            visitorId,
        }).sort({ createdAt: 1 }).limit(150);

        const chatStatus = docs.some((d) => d.chatStatus === 'ended') ? 'ended' : 'active';
        return res.json({
            chatStatus,
            messages: docs.map((d) => ({
                id: String(d._id),
                direction: d.direction || (d.senderEmail === 'visitor@website.local' ? 'visitor' : 'agent'),
                senderName: d.senderName,
                text: d.text,
                chatStatus: d.chatStatus || 'active',
                createdAt: d.createdAt,
            })),
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/workspace/chat/widget/:widgetId/config — Public config for external bottom-right chatbot widget
router.get('/chat/widget/:widgetId/config', async (req, res) => {
    try {
        const { widgetId } = req.params;
        const ws = await Workspace.findOne({ 'chatbots.id': widgetId });
        const bot = (ws?.chatbots || []).find((b) => b.id === widgetId);
        if (!bot || bot.enabled === false) {
            return res.status(404).json({ error: 'Chatbot widget not found or inactive.' });
        }
        return res.json({
            id: bot.id,
            name: bot.name,
            greeting: bot.greeting,
            accentColor: bot.accentColor || '#ea580c',
            autoReply: bot.autoReply || 'Thanks for reaching out! Our team has received your message in our live inbox.',
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/workspace/chat/widget/:widgetId/message — Public visitor sends message from website chatbot into CRM Inbox
router.post('/chat/widget/:widgetId/message', async (req, res) => {
    try {
        const { widgetId } = req.params;
        const { visitorId, visitorName, visitorEmail, text } = req.body || {};
        if (!text || !String(text).trim()) {
            return res.status(400).json({ error: 'Message text is required.' });
        }

        let ws = await Workspace.findOne({ 'chatbots.id': widgetId });
        if (!ws) {
            ws = await Workspace.findOne().sort({ updatedAt: -1 });
        }
        let ownerId = ws?.ownerId || req.user?._id;
        if (!ownerId) {
            const fallbackUser = await User.findOne({ status: { $ne: 'Suspended' } }).sort({ createdAt: 1 });
            ownerId = fallbackUser?._id;
        }
        if (!ownerId) {
            return res.status(404).json({ error: 'Workspace owner not found for chatbot.' });
        }

        const bot = (ws?.chatbots || []).find((b) => b.id === widgetId);
        const vId = String(visitorId || ('vis_' + Date.now()));
        const vName = String(visitorName || 'Website Visitor').trim();
        const vEmail = String(visitorEmail || '').trim().toLowerCase();

        const msg = await ChatMessage.create({
            senderId: ownerId,
            senderName: vName,
            senderEmail: vEmail || 'visitor@website.local',
            senderColor: bot?.accentColor || '#ea580c',
            channel: 'inbox',
            direction: 'visitor',
            chatStatus: 'active',
            visitorId: vId,
            visitorName: vName,
            visitorEmail: vEmail,
            widgetId,
            widgetName: bot?.name || 'Website Chatbot',
            recipientId: vId,
            recipientName: vName,
            text: String(text).trim(),
            readBy: [],
        });

        return res.status(201).json({
            ok: true,
            visitorId: vId,
            autoReply: bot?.autoReply || 'Thanks for your message! A team member will reply shortly.',
            message: {
                id: String(msg._id),
                visitorId: msg.visitorId,
                visitorName: msg.visitorName,
                visitorEmail: msg.visitorEmail,
                widgetId: msg.widgetId,
                widgetName: msg.widgetName,
                direction: msg.direction,
                chatStatus: msg.chatStatus,
                senderId: String(msg.senderId),
                senderName: msg.senderName,
                senderColor: msg.senderColor,
                text: msg.text,
                createdAt: msg.createdAt,
            },
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

module.exports = router;