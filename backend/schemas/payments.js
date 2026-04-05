const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: 'user',
        required: true
    },
    reservation: {
        type: mongoose.Types.ObjectId,
        ref: 'reservation'
    },
    methods: {
        type: String,
        enum: ['cod', 'zalo', 'vnpay', 'momo'],
        default: 'cod'
    },
    transactionID: {
        type: String
    },
    status: {
        type: String,
        enum: ['pending', 'failure', 'paid', 'refunded'],
        default: 'pending'
    },
    providerResponse: {
        type: mongoose.Schema.Types.Mixed
    },
    pendingAt: Date,
    failureAt: Date,
    paidAt: Date,
    refundedAt: Date,
    idempotency: {
        type: String,
        unique: true,
        sparse: true
    }
}, { timestamps: true });

module.exports = mongoose.model('payment', paymentSchema);