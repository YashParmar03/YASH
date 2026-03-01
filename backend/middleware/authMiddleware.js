const jwt = require("jsonwebtoken");
const Employee = require("../models/Employee");

// ================= PROTECT ROUTES =================
exports.protect = async (req, res, next) => {
    let token;

    try {
        // ✅ Get token from Authorization header
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        }

        // ❌ No token
        if (!token) {
            return res.status(401).json({ message: "Not authorized, token missing" });
        }

        // ✅ Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // ✅ Find user in DB
        const user = await Employee.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        // ✅ Attach user to request    
        req.user = user;

        next();

    } catch (error) {
        console.error("Auth Middleware Error:", error);
        return res.status(401).json({ message: "Not authorized, token failed" });
    }
};