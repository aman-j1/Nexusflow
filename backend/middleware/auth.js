const jwt = require('jsonwebtoken');
const User = require('../modals/userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'nexusflow_super_secret_jwt_key_2026';

async function requireAuth(req, res, next) {
    try {
        const header = req.headers.authorization || '';
        const token = header.startsWith('Bearer ') ? header.slice(7) : null;
        if (!token) {
            return res.status(401).json({ error: 'Authentication token required.' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ error: 'User account not found.' });
        }
        if (user.status === 'Suspended') {
            return res.status(403).json({ error: 'Account suspended by Administrator.' });
        }

        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Invalid or expired token.' });
    }
}

function requireAdmin(req, res, next) {
    if (req.user.role !== 'Super Admin' && req.user.role !== 'Admin') {
        return res.status(403).json({ error: 'Admin or Super Admin privileges required.' });
    }
    next();
}

module.exports = { requireAuth, requireAdmin, JWT_SECRET };