const Employee = require("../models/Employee");

// ================= GET ALL USERS (ADMIN ONLY) =================
exports.getAllUsers = async (req, res) => {
    try {
        // Only Admin
        if (req.user.role !== "Admin") {
            return res.status(403).json({ message: "Only Admin can view users" });
        }

        const users = await Employee.find().select("-password");
        res.json(users);
    } catch (err) {
        console.error("Get Users Error:", err);
        res.status(500).json({ message: err.message });
    }
};


// ================= UPDATE USER ROLE (ADMIN ONLY) =================
exports.updateUserRole = async (req, res) => {
    try {
        // Only Admin can change roles
        if (req.user.role !== "Admin") {
            return res.status(403).json({ message: "Only Admin can change roles" });
        }

        const { role } = req.body;
        const userId = req.params.id;

        // Validate role
        const validRoles = ["Admin", "HR", "Employee"];
        if (!validRoles.includes(role)) {
            return res.status(400).json({ message: "Invalid role" });
        }

        // Prevent removing last Admin (optional security)
        if (role !== "Admin") {
            const adminCount = await Employee.countDocuments({ role: "Admin" });
            const user = await Employee.findById(userId);
            if (user.role === "Admin" && adminCount === 1) {
                return res.status(400).json({ message: "At least one Admin required" });
            }
        }

        const updatedUser = await Employee.findByIdAndUpdate(
            userId,
            { role },
            { new: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(updatedUser);
    } catch (err) {
        console.error("Update Role Error:", err);
        res.status(500).json({ message: err.message });
    }
};