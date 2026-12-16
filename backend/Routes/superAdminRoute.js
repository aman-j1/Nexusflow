const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../modals/userModel');
const Workspace = require('../modals/workModel');
const Payment = require('../modals/invoice-paymentModel');
const ActivityLog = require('../modals/activityModel');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.use(requireAuth, requireAdmin);

// GET /api/admin/overview — All users, payments, and recent activity logs
router.get('/overview', async (req, res) => {
    try {
        const [users, payments, activities] = await Promise.all([
            User.find().sort({ createdAt: -1 }),
            Payment.find().sort({ createdAt: -1 }),
            ActivityLog.find().sort({ createdAt: -1 }).limit(150),
        ]);

        return res.json({
            users: users.map((u) => {
                const safe = u.toSafeProfile();
                return {
                    ...safe,
                    canCreateProperties: u.canCreateProperties !== false,
                    propertyLimit: Number(u.propertyLimit ?? ((u.plan || 'Starter') === 'Starter' ? 10 : 100)),
                    planLimits: u.planLimits || null,
                };
            }),
            payments,
            activities,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/admin/users — Super Admin creates a new user with password & plan quotas
router.post('/users', async (req, res) => {
    try {
        const { name, email, password, role, plan, status, dept, twoFA, canCreateProperties, propertyLimit } = req.body;
        if (!name || !email || !password || password.length < 6) {
            return res.status(400).json({ error: 'Name, email, and password (min 6 chars) are required.' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        if (await User.findOne({ email: normalizedEmail })) {
            return res.status(409).json({ error: 'Email already exists.' });
        }

        const resolvedPlan = plan || 'Pro';
        const resolvedLimit =
            propertyLimit !== undefined
                ? Math.max(0, Number(propertyLimit))
                : resolvedPlan === 'Starter'
                    ? 10
                    : resolvedPlan === 'Enterprise'
                        ? 1000
                        : 100;

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash,
            role: role || 'Member',
            plan: resolvedPlan,
            status: status || 'Active',
            dept: dept || 'Operations',
            twoFA: Boolean(twoFA),
            canCreateProperties: canCreateProperties !== undefined ? Boolean(canCreateProperties) : true,
            propertyLimit: resolvedLimit,
        });

        await Workspace.create({ ownerId: user._id });
        await ActivityLog.log(req.user.email, 'Users', `Admin created user ${user.email} (${user.role})`, req.user._id);

        return res.status(201).json({ user: user.toSafeProfile() });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// PATCH /api/admin/users/:id — Update user role, status, plan, property quota, or reset password
router.patch('/users/:id', async (req, res) => {
    try {
        const { name, role, plan, status, dept, twoFA, newPassword, canCreateProperties, propertyLimit } = req.body;
        const target = await User.findById(req.params.id);
        if (!target) return res.status(404).json({ error: 'User not found.' });

        if (name) target.name = name.trim();
        if (role) target.role = role;
        if (plan) target.plan = plan;
        if (status) target.status = status;
        if (dept !== undefined) target.dept = dept;
        if (twoFA !== undefined) target.twoFA = Boolean(twoFA);
        if (canCreateProperties !== undefined) target.canCreateProperties = Boolean(canCreateProperties);
        if (propertyLimit !== undefined) target.propertyLimit = Math.max(0, Number(propertyLimit));
        if (newPassword && newPassword.length >= 6) {
            target.passwordHash = await bcrypt.hash(newPassword, 10);
        }

        await target.save();
        await ActivityLog.log(
            req.user.email,
            'Security',
            `Updated user ${target.email} (role: ${target.role}, status: ${target.status}, props: ${target.canCreateProperties ? target.propertyLimit + ' max' : 'Blocked'})`,
            req.user._id
        );

        return res.json({ user: target.toSafeProfile() });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// PUT /api/admin/plan-quotas — Apply Starter / Pro / Enterprise plan limits across users in MongoDB
router.put('/plan-quotas', async (req, res) => {
    try {
        const { planQuotas } = req.body || {};
        if (!planQuotas || typeof planQuotas !== 'object') {
            return res.status(400).json({ error: 'planQuotas object is required.' });
        }

        for (const [planName, limits] of Object.entries(planQuotas)) {
            if (!limits || typeof limits !== 'object') continue;
            await User.updateMany(
                { plan: planName },
                {
                    $set: {
                        canCreateProperties: limits.canCreateProperties !== false,
                        propertyLimit: Math.max(0, Number(limits.maxProperties ?? (planName === 'Starter' ? 10 : 100))),
                        planLimits: limits,
                    },
                }
            );
        }

        await ActivityLog.log(req.user.email, 'Security', 'Updated Starter / Pro / Enterprise plan quotas in MongoDB', req.user._id);
        return res.json({ ok: true });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// DELETE /api/admin/users/:id — Delete user & their isolated workspace
router.delete('/users/:id', async (req, res) => {
    try {
        const target = await User.findById(req.params.id);
        if (!target) return res.status(404).json({ error: 'User not found.' });

        await User.deleteOne({ _id: target._id });
        await Workspace.deleteOne({ ownerId: target._id });
        await ActivityLog.log(req.user.email, 'Users', `Deleted user ${target.email}`, req.user._id);

        return res.json({ ok: true });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/admin/payments — Record payment/invoice in MongoDB
router.post('/payments', async (req, res) => {
    try {
        const { userId, userName, userEmail, amount, status = 'Paid', method = 'UPI / Razorpay', date, description } = req.body || {};
        const count = await Payment.countDocuments();
        const invoiceId = 'INV-' + (2045 + count);
        const payment = await Payment.create({
            invoiceId,
            userId: userId || null,
            userName: userName || 'Customer',
            userEmail: userEmail || 'billing@nexusflow.io',
            amount: Number(amount || 0),
            status,
            method,
            date: date || new Date().toISOString().split('T')[0],
            description: description || 'CRM Subscription',
        });
        await ActivityLog.log(req.user.email, 'Billing', `Recorded payment ${invoiceId} (₹${payment.amount})`, req.user._id);
        return res.status(201).json({ ok: true, payment });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// PATCH /api/admin/payments/:id — Update payment status in MongoDB
router.patch('/payments/:id', async (req, res) => {
    try {
        const payment = await Payment.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        if (!payment) return res.status(404).json({ error: 'Payment not found.' });
        return res.json({ ok: true, payment });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// DELETE /api/admin/payments/:id — Delete payment from MongoDB
router.delete('/payments/:id', async (req, res) => {
    try {
        await Payment.findByIdAndDelete(req.params.id);
        return res.json({ ok: true });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

module.exports = router;