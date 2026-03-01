const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const checkLeave = require("../middleware/checkLeave"); // ✅ ADD THIS

const {
    getAttendance,
    postAttendance,
    updateAttendance,
} = require("../controllers/attendanceController");

// GET attendance
router.get("/", protect, getAttendance);

// POST attendance (BLOCK IF LEAVE)
router.post("/", protect, checkLeave, postAttendance);

// UPDATE attendance
router.put("/:id", protect, updateAttendance);

module.exports = router;    