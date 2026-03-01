const express = require("express");
const router = express.Router();

const {
    addEvent,
    getEvents,
    getDepartmentEvents,
} = require("../controllers/eventController");

// Admin / HR add event
router.post("/add", addEvent);

// Admin calendar - all events
router.get("/", getEvents);

// Employee department filter
router.get("/department/:dept", getDepartmentEvents);

module.exports = router;