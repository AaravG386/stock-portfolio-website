const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware"); // ✅ Fixed: Added curly braces
const { getProfile, changePassword } = require("../controllers/profileController");

router.get("/", protect, getProfile);
router.put("/change-password", protect, changePassword);

module.exports = router;