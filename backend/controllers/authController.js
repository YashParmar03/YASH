const Employee = require("../models/Employee");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= LOGIN =================
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        // Find employee
        const user = await Employee.findOne({ email });
        if (!user) return res.status(401).json({ message: "Invalid credentials" });

        // Check password
        const isMatch = await bcrypt.compare(password, user.password || "");
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

        // ✅ CREATE TOKEN WITH ROLE + DEPARTMENT
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
                department: user.department
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // ✅ SEND USER DATA TO FRONTEND
        const userData = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            department: user.department   // ⭐ IMPORTANT
        };

        res.json({ token, user: userData });

    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ message: "Server error" });
    }
};