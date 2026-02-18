const { Schema, model } = require("mongoose");

const planSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    priceAdded: {
        type: Number,
        required: true,
        trim: true
    },
    availableStartTime: {
        type: String,
        required: true,
        trim: true
    },
    availableEndTime: {
        type: String,
        required: true,
        trim: true
    },
    duration: {
        type: String,
        required: true,
        trim: true
    },
}, { timestamps: true });

const planModel = model("Plan", planSchema);

module.exports = planModel;