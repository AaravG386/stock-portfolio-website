const express = require("express");
const router = express.Router();

const { getQuote, getIndices, getStockDetail } = require("../controllers/stockController");
const { protect } = require("../middleware/authMiddleware");

router.get("/quote/:symbol", protect, getQuote);
router.get("/indices", protect, getIndices);
router.get("/detail/:symbol", protect, getStockDetail);

module.exports = router;