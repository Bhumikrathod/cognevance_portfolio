// Defines how a contact message is stored in MongoDB
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true, maxlength: 100 },
        email: { type: String, required: true, trim: true, lowercase: true },
        message: { type: String, required: true, trim: true, maxlength: 2000 },
    },
    { timestamps: true } // Adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("Message", messageSchema);