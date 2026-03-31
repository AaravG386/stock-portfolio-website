const Transaction = require("../models/Transaction");

// GET TRANSACTIONS
const getTransactions = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const transactions = await Transaction.find({ userId })
      .sort({ timestamp: -1 }); // latest first

    res.json({
      success: true,
      data: transactions,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTransactions,
};