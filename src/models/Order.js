const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    side: {
        type: String,
        enum: ['BUY', 'SELL'],
        required: true
    },
    type: {
        type: String,
        enum: ['LIMIT', 'MARKET'],
        required: true
    },
    symbol: {
        type: String,
        required: true,
        uppercase: true   // "BTC-USDT", "ETH-USDT"
    },
    price: {
        type: Number,
        required: function () {
            // MARKET orders don't need a price
            return this.type === 'LIMIT';
        }
    },
    quantity: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['PENDING', 'FILLED', 'PARTIALLY_FILLED', 'CANCELLED'],
        default: 'PENDING'
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);