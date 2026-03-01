const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        mobile: String,
        employeeId: String,

        // ✅ Department must match Event model
        department: {
            type: String,
            enum: ["IT", "Accounts", "Management", "HR", "Sales"],
            required: true,
        },

        designation: String,
        joiningDate: Date,
        branch: String,
        username: String,

        role: {
            type: String,
            enum: ["Admin", "HR", "Employee"],
            default: "Employee",
        },

        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);