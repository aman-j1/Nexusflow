const express = require('express');
const Workspace = require('../modals/workModel');
const Deal = require('../modals/dealModel');
const Contact = require('../modals/contactModel');
const ActivityLog = require('../modals/activityModel');
const User = require('../modals/userModel');
const ChatMessage = require('../models/ChatMessage');
const ChatRequest = require('../modals/chatModel');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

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
            forms: ws.forms || [],
            privateApps: ws.privateApps || [],
            customObjects: ws.customObjects || [],
            customObjectRecords: ws.customObjectRecords || {},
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
            forms,
            privateApps,
            customObjects,
            customObjectRecords,
            activityNote,
        } = req.body;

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

module.exports = router;