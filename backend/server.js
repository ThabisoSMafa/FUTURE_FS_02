const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const leadRoutes = require("./routes/leadRoutes");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const app = express();
const path = require("path");

// Middleware
app.use(cors());
app.use(express.json());
// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));
app.use("/api/auth", authRoutes);
const protect = require("./middleware/authMiddleware");

app.use("/api/leads", protect, leadRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Client Lead Management System API is running!");
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "Backend is working!"
    });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });