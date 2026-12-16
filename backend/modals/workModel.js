const mongoose = require('mongoose');

const workspaceSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            unique: true,
            required: true,
        },
        spaces: { type: Array, default: [] },
        companies: { type: Array, default: [] },
        orders: { type: Array, default: [] },
        tasks: { type: Array, default: [] },
        timeLogs: { type: Array, default: [] },
        pipelines: { type: Array, default: [] },
        activePipelineId: { type: String, default: 'pipe_b2b' },
        timelines: { type: Object, default: {} },
        workflows: { type: Array, default: [] },
        auditLogs: { type: Array, default: [] },
        layoutOrders: { type: Object, default: {} },
        propertySchemas: {
            type: Object,
            default: { contact: [], deal: [], company: [], order: [], space: [], task: [] },
        },
        formLayouts: {
            type: Object,
            default: { deal: [], contact: [], company: [], order: [] },
        },
        formLayouts: {
            type: Object,
            default: { deal: [], contact: [] },
        },
        forms: { type: Array, default: [] },
        privateApps: { type: Array, default: [] },
        customObjects: { type: Array, default: [] },
        customObjectRecords: { type: Object, default: {} },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Workspace', workspaceSchema);