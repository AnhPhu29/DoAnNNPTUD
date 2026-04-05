let mongoose = require('mongoose');

let reservationSchema = mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: 'user',
        required: true
    },
    items: [{
        product: { type: mongoose.Types.ObjectId, ref: 'product' },
        quantity: { type: Number, default: 1 },
        price: { type: Number, required: true },
        subtotal: { type: Number, required: true },
        promotion: { type: Number, default: 0 }
    }],
    status: {
        type: String,
        enum: ['actived', 'cancelled', 'expired', 'transfer'],
        default: 'actived'
    },
    expiredIn: {
        type: Date,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    promotion: {
        type: Number,
        default: 0
    },
    idempotency: {
        type: String,
        unique: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = new mongoose.model('reservation', reservationSchema);