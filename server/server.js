// Entry point of the backend
// Use public DNS servers so the MongoDB Atlas address can be resolved
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config(); // Load variables from the .env file
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const contactRoutes = require("./routes/Contact");

const app = express();

// Needed on Render so rate limiting sees the real visitor IP
app.set("trust proxy", 1);

// Allow only our frontend to call this API
app.use(cors({ origin: process.env.CLIENT_URL }));
// Read JSON bodies sent by the frontend
app.use(express.json());

// Health check: open /api/health in the browser to test the server
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 5000;

// Connect to the database first, then start the server
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => console.error("MongoDB connection failed:", err.message));