const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");

require("dotenv").config();

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const username = process.env.ADMIN_USERNAME;
const password = process.env.ADMIN_PASSWORD;

        const existingAdmin = await Admin.findOne({ username });

        if (existingAdmin) {
            console.log("Admin account already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await Admin.create({
            username,
            password: hashedPassword
        });

        console.log("Admin account created successfully!");

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();