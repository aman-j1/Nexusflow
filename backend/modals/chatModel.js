const mongoose = require('mongoose');

/**
 * ChatMessage Schema
 * Stores #general-team channel messages and 1-on-1 direct messages between accepted Members.
 */
const chatMessageSchema = new mongoose.Schema(
    {
        senderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        senderName: { type: String, required: true, trim: true },
        senderEmail: { type: String, required: true, lowercase: true, trim: true },
        senderColor: { type: String, default: '#0d9488' },
        recipientId: { type: String, default: 'ALL', index: true }, // 'ALL' for Team Channel, or User _id for DM
        recipientName: { type: String, default: 'General Team' },
        channel: { type: String, enum: ['team', 'inbox'], default: 'team', index: true },
        visitorId: { type: String, default: '', index: true },
        visitorName: { type: String, default: '' },
        visitorEmail: { type: String, default: '' },
        widgetId: { type: String, default: '' },
        widgetName: { type: String, default: '' },
        direction: { type: String, enum: ['visitor', 'agent', 'system'], default: 'visitor' },
        chatStatus: { type: String, enum: ['active', 'ended'], default: 'active', index: true },
        text: { type: String, required: true, trim: true },
        readBy: { type: [String], default: [] },
    },
    { timestamps: true }
);

/**
- ChatRequest Schema
 * Tracks 1-on-1 chat connection requests between CRM workspace users
 * before direct messaging is unlocked.
 */
const chatRequestSchema = new mongoose.Schema(
    {
        senderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        senderName: { type: String, required: true, trim: true },
        senderEmail: { type: String, required: true, lowercase: true, trim: true },
        senderColor: { type: String, default: '#0d9488' },
        recipientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        recipientName: { type: String, required: true, trim: true },
        recipientEmail: { type: String, required: true, lowercase: true, trim: true },
        status: {
            type: String,
            enum: ['pending', 'accepted', 'declined'],
            default: 'pending',
            index: true,
        },
    },
    { timestamps: true }
);

// Prevent duplicate request records for the same sender -> recipient pair
chatRequestSchema.index({ senderId: 1, recipientId: 1 }, { unique: true });

const ChatMessage = mongoose.models.ChatMessage || mongoose.model('ChatMessage', chatMessageSchema);
const ChatRequest = mongoose.models.ChatRequest || mongoose.model('ChatRequest', chatRequestSchema);

module.exports = { ChatMessage, ChatRequest };