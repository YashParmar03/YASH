// Controller to get logged-in employee profile
exports.getProfile = async (req, res) => {
    try {
        if (!req.user) return res.status(404).json({ message: "User not found" });

        const profile = {
            employeeId: req.user._id,
            fullName: req.user.fullName,
            email: req.user.email,
            mobile: req.user.mobile,
            department: req.user.department,
            role: req.user.role,
            designation: req.user.designation,
            branch: req.user.branch,
        };

        res.json(profile);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};