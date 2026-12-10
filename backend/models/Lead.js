const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    company: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: ["New", "Contacted", "Interested", "Converted", "Lost"],
        default: "New"
    },

    notes: {
        type: String,
        default: ""
    },

    followUpDate: {
        type: Date,
        default: null
    }

}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);