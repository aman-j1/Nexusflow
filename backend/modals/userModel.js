const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        username: { type: String, trim: true, default: '' },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        passwordHash: { type: String, required: true },
        plainPassword: { type: String, default: '' },
        role: {
            type: String,
            enum: ['Super Admin', 'Admin', 'Manager', 'Member', 'Viewer'],
            default: 'Member',
        },
        plan: {
            type: String,
            enum: ['Enterprise', 'Pro', 'Starter'],
            default: 'Pro',
        },
        canCreateProperties: {
            type: Boolean,
            default: true,
        },
        propertyLimit: {
            type: Number,
            default: 10,
        },
        planLimits: {
            type: Object,
            default: null,
        },
        status: {
            type: String,
            enum: ['Active', 'Invited', 'Suspended'],
            default: 'Active',
        },
        org: { type: String, default: 'NexusFlow Studio', trim: true },
        dept: { type: String, default: 'Operations', trim: true },
        avatarColor: { type: String, default: '#0d9488' },
        avatarUrl: { type: String, default: '' },
        twoFA: { type: Boolean, default: false },
        lastLoginAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

userSchema.methods.toSafeProfile = function () {
    return {
        id: this._id,
        name: this.name,
        username: this.username || '',
        email: this.email,
        role: this.role,
        plan: this.plan,
        canCreateProperties: this.canCreateProperties !== false,
        propertyLimit: Number(this.propertyLimit ?? (this.plan === 'Starter' ? 10 : 100)),
        planLimits: this.planLimits || null,
        status: this.status,
        org: this.org,
        dept: this.dept,
        avatarColor: this.avatarColor,
        avatarUrl: this.avatarUrl,
        twoFA: this.twoFA,
        lastLoginAt: this.lastLoginAt,
        createdAt: this.createdAt,
    };
};

module.exports = mongoose.models.User || mongoose.model('User', userSchema);