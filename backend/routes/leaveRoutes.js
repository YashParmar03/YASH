const express = require("express");
const router = express.Router();
const leaveController = require("../controllers/leaveController");

// Apply Leave
router.post("/apply", leaveController.applyLeave);

// ✅ CHECK TODAY LEAVE (MUST BE BEFORE :role/:userId)
router.get("/today/:empId", leaveController.checkTodayLeave);

// Get Leaves
router.get("/:role/:userId", leaveController.getLeaves);

// Update Leave Status
router.put("/update/:id", leaveController.updateLeaveStatus);

module.exports = router;