const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        clientId: { type: String, required: true, index: true }, // Frontend ID (e.g., ld_...)
        name: { type: String, required: true, trim: true },
        company: { type: String, default: '', trim: true },
        title: { type: String, default: 'Contact', trim: true },
        email: { type: String, default: '', lowercase: true, trim: true },
        phone: { type: String, default: '', trim: true },
        source: { type: String, default: 'Web Form' },
        score: { type: Number, default: 75 },
        lifecycleStage: { type: String, default: 'Lead' },
        leadStatus: { type: String, default: 'Open' },
        owner: { type: String, default: 'Workspace Member' },
        customFields: { type: Object, default: {} },
        customProperties: { type: Object, default: {} },
        associatedDealIds: { type: [String], default: [] },
        associatedSpaceIds: { type: [String], default: [] },
        associatedTaskIds: { type: [String], default: [] },
        createdAtStr: { type: String, default: '' },
    },
    { timestamps: true }
);

contactSchema.index({ ownerId: 1, clientId: 1 }, { unique: true });

module.exports = mongoose.model('Contact', contactSchema);