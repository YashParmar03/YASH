const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
        name: { type: String, required: true },
        date: { type: String, required: true },
        checkIn: String,
        checkOut: String,
        totalHours: String,
        status: { type: String, enum: ["Present", "Absent", "Leave"], default: "Present" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);