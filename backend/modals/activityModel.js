const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        actor: { type: String, required: true },
        category: { type: String, default: 'System' },
        action: { type: String, required: true },
    },
    { timestamps: true }
);

activityLogSchema.statics.log = async function (actor, category, action, userId = null) {
    try {
        await this.create({ userId, actor, category, action });
    } catch (err) {
        console.error('ActivityLog error:', err.message);
    }
};

module.exports = mongoose.model('ActivityLog', activityLogSchema);