const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
    {
        invoiceId: { type: String, required: true, unique: true },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        userName: { type: String, required: true },
        userEmail: { type: String, required: true },
        amount: { type: Number, required: true },
        status: {
            type: String,
            enum: ['Paid', 'Pending', 'Failed', 'Refunded'],
            default: 'Paid',
        },
        method: { type: String, default: 'UPI / Razorpay' },
        date: { type: String, required: true },
        description: { type: String, required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);