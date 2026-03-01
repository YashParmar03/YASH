const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Employee = require("./models/Employee");

mongoose.connect("mongodb://127.0.0.1:27017/admin");

async function createAdmin() {
    const email = "admin@gmail.com";

    const exists = await Employee.findOne({ email });
    if (exists) {
        console.log("⚠️ Admin already exists");
        process.exit();
    }

    const hashed = await bcrypt.hash("admin123", 10);

    await Employee.create({
        fullName: "Admin",
        email,
        password: hashed,
        role: "Admin",
        status: "Active",
    });

    console.log("✅ Admin created: admin@gmail.com / admin123");
    process.exit();
}

createAdmin();