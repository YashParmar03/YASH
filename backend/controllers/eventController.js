const Event = require("../models/Event");

// Admin/HR Add Event
exports.addEvent = async (req, res) => {
    try {
        const { date, title, type, department } = req.body;

        if (!date || !title || !department) {
            return res.status(400).json({ message: "All fields required" });
        }

        const event = await Event.create(req.body);
        res.status(201).json(event);
    }
    catch (err) {
        console.error("Add Event Error:", err);
        res.status(500).json({ message: err.message });
    }
};

// Employee View ALL events (Admin calendar)
exports.getEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    }
    catch (err) {
        console.error("Get Events Error:", err);
        res.status(500).json({ message: err.message });
    }
};

// Employee View Department Events
exports.getDepartmentEvents = async (req, res) => {
    try {
        const { dept } = req.params;

        const events = await Event.find({
            department: { $regex: new RegExp("^" + dept + "$", "i") }
        }).sort({ date: 1 });

        res.json(events);
    } catch (err) {
        console.error("Department Event Error:", err);
        res.status(500).json({ message: err.message });
    }
};