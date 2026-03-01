const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");
const Leave = require("../models/Leave"); // ✅ ADD THIS

// ================= GET ATTENDANCE =================
exports.getAttendance = async (req, res) => {
    try {
        const user = req.user;
        let records;

        if (user.role === "Admin") {
            records = await Attendance.find().sort({ date: -1 });
        }
        else if (user.role === "HR") {
            const employees = await Employee.find({ role: "Employee" });
            const employeeIds = employees.map((e) => e._id);
            records = await Attendance.find({ userId: { $in: employeeIds } })
                .sort({ date: -1 });
        }
        else {
            records = await Attendance.find({ userId: user._id })
                .sort({ date: -1 });
        }

        res.json(records || []);
    } catch (err) {
        console.error(err);
        res.status(500).json([]);
    }
};


// ================= POST ATTENDANCE =================
exports.postAttendance = async (req, res) => {
    try {
        const user = req.user;
        const { date, checkIn, checkOut, totalHours, status } = req.body;

        if (!user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        // ✅ CHECK APPROVED LEAVE FIRST
        const todayDate = new Date(date);
        todayDate.setHours(0, 0, 0, 0);

        const leave = await Leave.findOne({
            empId: user._id,
            status: "Approved",
            fromDate: { $lte: todayDate },
            toDate: { $gte: todayDate }
        });

        if (leave) {
            return res.status(400).json({
                message: `Attendance not allowed. You are on ${leave.leaveDuration} Leave.`,
            });
        }

        // ✅ CHECK EXISTING ATTENDANCE
        const existing = await Attendance.findOne({
            userId: user._id,
            date,
        });

        if (existing) {
            existing.checkOut = checkOut || existing.checkOut;
            existing.totalHours = totalHours || existing.totalHours;
            await existing.save();
            return res.json(existing);
        }

        // ✅ CREATE NEW ATTENDANCE
        const attendance = await Attendance.create({
            userId: user._id,
            name: user.fullName,
            date,
            checkIn,
            checkOut,
            totalHours,
            status: status || "Present",
        });

        res.status(201).json(attendance);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
};


// ================= UPDATE ATTENDANCE (ADMIN / HR) =================
exports.updateAttendance = async (req, res) => {
    try {
        const user = req.user;
        const { status } = req.body;

        if (!["Admin", "HR"].includes(user.role)) {
            return res.status(403).json({ message: "Forbidden" });
        }

        const attendance = await Attendance.findById(req.params.id);
        if (!attendance) {
            return res.status(404).json({ message: "Not found" });
        }

        attendance.status = status || attendance.status;
        await attendance.save();

        res.json(attendance);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
};