const { Schema, model } = require("mongoose");

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    availableStartTime: {
        type: String,
        required: false,
        trim: true
    },
    availableEndTime: {
        type: String,
        required: false,
        trim: true
    },
}, { timestamps: true });

const userModel = model("User", userSchema);

module.exports = userModel;
