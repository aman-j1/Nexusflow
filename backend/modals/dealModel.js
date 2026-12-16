const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        clientId: { type: String, required: true, index: true }, // Frontend ID (e.g., dl_...)
        pipelineId: { type: String, default: 'pipe_b2b' },
        title: { type: String, required: true, trim: true },
        company: { type: String, default: '', trim: true },
        contact: { type: String, default: '', trim: true },
        stage: { type: String, default: 'New Lead' },
        probability: { type: Number, default: 60 },
        followUpDate: { type: String, default: '' },
        value: { type: Number, default: 0 },
        dealType: { type: String, default: 'New Business' },
        priority: { type: String, default: 'High' },
        owner: { type: String, default: 'Workspace Member' },
        closedLostReason: { type: String, default: '' },
        quoteItems: { type: Array, default: [] },
        customProperties: { type: Object, default: {} },
        associatedContactIds: { type: [String], default: [] },
        associatedSpaceIds: { type: [String], default: [] },
        associatedTaskIds: { type: [String], default: [] },
        createdAtStr: { type: String, default: '' },
    },
    { timestamps: true }
);

dealSchema.index({ ownerId: 1, clientId: 1 }, { unique: true });

module.exports = mongoose.model('Deal', dealSchema);