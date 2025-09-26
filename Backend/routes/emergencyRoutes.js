const express = require("express");
const router = express.Router();
const EmergencyResponse = require("../models/EmergencyResponse");
router.post("/assign", async (req, res) => {
    try {
        const { disasterId, teamName, contactNumber } = req.body;

        if (!disasterId || !teamName || !contactNumber) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const newResponse = new EmergencyResponse({
            disasterId,
            teamName,
            contactNumber
        });

        await newResponse.save();
        res.status(201).json({ message: "Emergency response team assigned successfully!", newResponse });

    } catch (error) {
        res.status(500).json({ error: "Server Error", details: error.message });
    }
});

module.exports = router;
