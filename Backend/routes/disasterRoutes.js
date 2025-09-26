const express = require("express");
const router = express.Router();
const Disaster = require("../models/Disaster");
router.post("/add", async (req, res) => {
    try {
        const { type, location, severity, description } = req.body;
        const newDisaster = new Disaster({ type, location, severity, description });
        await newDisaster.save();
        res.status(201).json({ message: "Disaster reported successfully!", newDisaster });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.get("/", async (req, res) => {
    try {
        const disasters = await Disaster.find();
        res.status(200).json(disasters);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.get("/:id", async (req, res) => {
    try {
        const disaster = await Disaster.findById(req.params.id);
        if (!disaster) return res.status(404).json({ message: "Disaster not found" });
        res.status(200).json(disaster);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.delete("/:id", async (req, res) => {
    try {
        await Disaster.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Disaster report deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
