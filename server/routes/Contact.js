// Contact form route: POST /api/contact
const express = require("express");
const Message = require("../models/Message");

const router = express.Router();

router.post("/", async (req, res) => {
    const { name, email, message } = req.body;

    // Basic validation: all fields are required
    if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email and message are required." });
    }

    try {
        // Save the message in the database
        await Message.create({ name, email, message });
        res.status(201).json({ success: true });
    } catch (err) {
        console.error("Failed to save message:", err.message);
        res.status(500).json({ error: "Could not save the message." });
    }
});

module.exports = router;