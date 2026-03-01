const Leave = require("../models/Leave");
const mongoose = require("mongoose");

// ================= APPLY LEAVE =================
exports.applyLeave = async (req, res) => {
    try {
        const { empId, empName, role, leaveType, fromDate, toDate, reason, leaveDuration } = req.body;

        if (!empId || !empName || !role || !leaveType || !fromDate || !leaveDuration) {
            return res.status(400).json({ msg: "Missing required fields" });
        }

        if (role.toLowerCase() === "admin") {
            return res.status(403).json({ msg: "Admin cannot apply leave" });
        }

        if (!mongoose.Types.ObjectId.isValid(empId)) {
            return res.status(400).json({ msg: "Invalid Employee ID" });
        }

        const startDate = new Date(fromDate);
        let endDate = toDate ? new Date(toDate) : startDate;

        // Half Day Fix
        if (leaveDuration === "Half Day") {
            endDate = startDate;
        }

        const leave = await Leave.create({
            empId,
            empName,
            role: role.toLowerCase(),
            leaveType,
            leaveDuration,
            fromDate: startDate,
            toDate: endDate,
            reason,
            status: "Pending",
        });

        res.json({ msg: "Leave Applied Successfully", leave });

    } catch (err) {
        console.error("APPLY LEAVE ERROR:", err);
        res.status(500).json({ error: err.message });
    }
};

// ================= GET LEAVES =================
exports.getLeaves = async (req, res) => {
    try {
        const { role, userId } = req.params;
        let leaves = [];

        if (role.toLowerCase() === "employee") {
            leaves = await Leave.find({ empId: userId });
        }
        else if (role.toLowerCase() === "hr") {
            leaves = await Leave.find({ $or: [{ role: "employee" }, { empId: userId }] });
        }
        else if (role.toLowerCase() === "admin") {
            leaves = await Leave.find();
        }

        res.json(leaves);
    } catch (err) {
        console.error("GET LEAVE ERROR:", err);
        res.status(500).json({ error: err.message });
    }
};

// ================= APPROVE / REJECT LEAVE =================
exports.updateLeaveStatus = async (req, res) => {
    try {
        const { status, role, userId } = req.body;

        const leave = await Leave.findById(req.params.id);
        if (!leave) return res.status(404).json({ msg: "Leave not found" });

        const userRole = role.toLowerCase();

        // HR permission check
        if (userRole === "hr" && leave.role !== "employee" && leave.empId.toString() !== userId) {
            return res.status(403).json({ msg: "HR cannot approve this leave" });
        }

        // Employee cannot approve
        if (userRole === "employee") {
            return res.status(403).json({ msg: "Employee cannot approve leaves" });
        }

        leave.status = status;
        await leave.save();

        res.json({ msg: "Leave status updated", leave });

    } catch (err) {
        console.error("UPDATE ERROR:", err);
        res.status(500).json({ error: err.message });
    }
};

// ================= CHECK TODAY LEAVE =================
exports.checkTodayLeave = async (req, res) => {
    try {
        const { empId } = req.params;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const leave = await Leave.findOne({
            empId,
            status: "Approved",
            fromDate: { $lte: today },
            toDate: { $gte: today }
        });

        res.json({ onLeave: !!leave, leave });

    } catch (err) {
        console.log("CHECK TODAY LEAVE ERROR:", err);
        res.status(500).json({ error: err.message });
    }
};