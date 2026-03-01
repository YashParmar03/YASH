const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Employee = require("./models/Employee");

mongoose.connect("mongodb://127.0.0.1:27017/admin");

async function fix() {
    const hashed = await bcrypt.hash("rahul@123", 10);

    await Employee.updateOne(
        { email: "rahul@gmail.com" },
        { $set: { password: hashed } }
    );

    console.log("✅ Password hashed for rahul@gmail.com");
    process.exit();
}

fix();