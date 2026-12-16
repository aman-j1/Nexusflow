const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../modals/userModel');
const Workspace = require('../modals/workModel');
const ActivityLog = require('../modals/activityModel');
const { requireAuth, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, org, dept } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email, and password are required.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters.' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        if (await User.findOne({ email: normalizedEmail })) {
            return res.status(409).json({ error: 'Email is already registered.' });
        }

        const totalUsers = await User.countDocuments();
        const role = totalUsers === 0 ? 'Super Admin' : 'Member';
        const colors = ['#0d9488', '#2563eb', '#7c3aed', '#d97706', '#e11d48'];
        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash,
            role,
            plan: totalUsers === 0 ? 'Enterprise' : 'Pro',
            status: 'Active',
            org: (org || 'NexusFlow Studio').trim(),
            dept: (dept || 'Operations').trim(),
            avatarColor: colors[totalUsers % colors.length],
        });

        await Workspace.create({ ownerId: user._id });
        await ActivityLog.log(user.email, 'Auth', `Registered new ${role} account`, user._id);

        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
        return res.status(201).json({ token, user: user.toSafeProfile() });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required.' });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() });
        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }
        if (user.status === 'Suspended') {
            return res.status(403).json({ error: 'Your account has been suspended.' });
        }

        user.lastLoginAt = new Date();
        if (user.status === 'Invited') user.status = 'Active';
        await user.save();

        await ActivityLog.log(user.email, 'Auth', 'Signed in to workspace', user._id);

        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ token, user: user.toSafeProfile() });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
    return res.json({ user: req.user.toSafeProfile() });
});

// PATCH /api/auth/profile
router.patch('/profile', requireAuth, async (req, res) => {
    try {
        const { name, org, dept, avatarColor, avatarUrl, newPassword } = req.body;
        if (name) req.user.name = name.trim();
        if (org !== undefined) req.user.org = org.trim();
        if (dept !== undefined) req.user.dept = dept.trim();
        if (avatarColor) req.user.avatarColor = avatarColor;
        if (avatarUrl !== undefined) req.user.avatarUrl = avatarUrl;
        if (newPassword && newPassword.length >= 6) {
            req.user.passwordHash = await bcrypt.hash(newPassword, 10);
        }

        await req.user.save();
        await ActivityLog.log(req.user.email, 'Users', 'Updated profile settings', req.user._id);
        return res.json({ user: req.user.toSafeProfile() });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

module.exports = router;