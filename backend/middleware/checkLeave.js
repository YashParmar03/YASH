const Leave = require("../models/Leave");

const checkLeave = async (req, res, next) => {
    try {
        const userId = req.user.id || req.user._id; // JWT user ID

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const leave = await Leave.findOne({
            empId: userId,
            status: "Approved",
            fromDate: { $lte: today },
            toDate: { $gte: today }
        });

        if (leave) {
            return res.status(403).json({
                msg: "You are on approved leave today. Attendance not allowed."
            });
        }

        next();
    } catch (err) {
        console.log("Leave Middleware Error:", err);
        res.status(500).json({ error: err.message });
    }
};

module.exports = checkLeave;