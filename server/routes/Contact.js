// Contact form route: POST /api/contact
const express = require("express");
const rateLimit = require("express-rate-limit");
const Message = require("../models/Message");

const router = express.Router();

// Allow only 5 messages per IP every 15 minutes
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many messages. Please try again later." },
});

// Simple email format check
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Escape special characters so user text cannot inject HTML into the email
const escapeHtml = (text) =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Sends an email notification through the Resend HTTP API
async function sendNotification({ name, email, message }) {
    // Skip if email is not configured
    if (!process.env.RESEND_API_KEY || !process.env.NOTIFY_EMAIL) {
        console.log("Email skipped: RESEND_API_KEY or NOTIFY_EMAIL is missing");
        return;
    }

    const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from: "Portfolio <onboarding@resend.dev>",
            to: [process.env.NOTIFY_EMAIL],
            reply_to: email, // Pressing "Reply" in Gmail answers the visitor
            subject: `New portfolio message from ${name}`,
            html: `
        <h3>New message from your portfolio</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
        }),
    });

    if (!res.ok) {
        // Include Resend's own explanation in the error
        const details = await res.text();
        throw new Error(`Resend status ${res.status}: ${details}`);
    }
    console.log("Email notification sent to", process.env.NOTIFY_EMAIL);
}

// Only ONE route here: the rate limiter runs first, then the handler
router.post("/", limiter, async (req, res) => {
    const { name, email, message, website } = req.body;

    // Honeypot: real visitors never fill this hidden field, bots do.
    // Pretend success so bots do not learn they were caught.
    if (website) {
        return res.status(201).json({ success: true });
    }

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
    } catch (err) {
        console.error("Failed to save message:", err.message);
        return res.status(500).json({ error: "Could not save the message." });
    }

    // The message is already saved, so an email failure must not break the form
    try {
        await sendNotification({ name, email, message });
    } catch (err) {
        console.error("Failed to send email notification:", err.message);
    }

    res.status(201).json({ success: true });
});

module.exports = router;