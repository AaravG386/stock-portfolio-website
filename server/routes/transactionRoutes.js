const express = require("express");
const router = express.Router();

const { getTransactions } = require("../controllers/transactionController");
const { protect } = require("../middleware/authMiddleware");

// Get all transactions for logged-in user
router.get("/", protect, getTransactions);

module.exports = router;