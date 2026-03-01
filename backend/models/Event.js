const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
    {
        date: { type: String, required: true },
        title: { type: String, required: true },

        type: {
            type: String,
            enum: ["Meeting", "Holiday"],
            default: "Meeting",
        },

        department: {
            type: String,
            enum: ["IT", "Accounts", "Management", "HR", "Sales"],
            required: true,
        },

        createdBy: {
            type: String,
            default: "Admin",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);