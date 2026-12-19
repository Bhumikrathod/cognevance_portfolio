// Contact form route: POST /api/contact
const express = require("express");
const Message = require("../models/Message");

const router = express.Router();

// Simple email format check
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/", async (req, res) => {
    const { name, email, message } = req.body;

    // All fields are required
    if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email and message are required." });
    }
    // Email must look valid
    if (!emailPattern.test(email)) {
        return res.status(400).json({ error: "Please enter a valid email address." });
    }
    // Message must have some content
    if (message.trim().length < 5) {
        return res.status(400).json({ error: "Message must be at least 5 characters." });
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