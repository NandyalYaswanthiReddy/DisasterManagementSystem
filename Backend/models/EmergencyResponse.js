const mongoose = require("mongoose");

const EmergencyResponseSchema = new mongoose.Schema({
    disasterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Disaster",
        required: true
    },
    teamName: {
        type: String,
        required: true
    },
    contactNumber: {
        type: String,
        required: true
    },
    assignedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("EmergencyResponse", EmergencyResponseSchema);
