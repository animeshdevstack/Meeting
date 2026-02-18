const { Schema, model } = require('mongoose');

const paymentSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    planId: {
        type: Schema.Types.ObjectId,
        ref: "Plan",
        required: true
    },
    amount: {
        type: Number,
        required: true,
        trim: true
    },
    status: {
        type: String,
        required: true,
        trim: true
    },
    paymentId: {
        type: String,
        required: true,
        trim: true
    },
    razorpayOrderId: {
        type: String,
        required: true,
        trim: true
    },
    razorpaySignature: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true });

const paymentModel = model("Payment", paymentSchema);

module.exports = paymentModel;
