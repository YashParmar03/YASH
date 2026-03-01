const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { getAllUsers, updateUserRole } = require("../controllers/roleController");

// Admin only routes
router.get("/", protect, getAllUsers);
router.put("/:id", protect, updateUserRole);

module.exports = router;