const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema(
    {
        empId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        empName: { type: String, required: true },
        role: { type: String, enum: ["employee", "hr", "admin"], required: true },
        leaveType: { type: String, required: true },

        // ✅ ADD THIS FIELD
        leaveDuration: {
            type: String,
            enum: ["Full Day", "Half Day"],
            default: "Full Day"
        },

        fromDate: { type: Date, required: true },
        toDate: { type: Date, required: true },
        reason: { type: String },
        status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Leave", leaveSchema);