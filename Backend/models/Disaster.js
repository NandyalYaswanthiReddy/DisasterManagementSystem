const mongoose = require("mongoose");

const disasterSchema = new mongoose.Schema({
    type: { type: String, required: true }, 
    location: { type: String, required: true },
    severity: { type: String, required: true }, 
    description: { type: String },
    reportedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Disaster", disasterSchema);
