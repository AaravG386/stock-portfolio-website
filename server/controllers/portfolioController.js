const Portfolio = require("../models/Portfolio");
const User = require("../models/User");
const Transaction = require("../models/Transaction");
const { getStockQuote } = require("../services/stockService");

// GET PORTFOLIO
const getPortfolio = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const portfolio = await Portfolio.findOne({ userId });

    if (!portfolio) {
      return res.json({
        success: true,
        data: [],
      });
    }

    const enrichedHoldings = await Promise.all(
      portfolio.holdings.map(async (holding) => {
        const base = holding.toObject();

        let currentPrice;
        try {
          currentPrice = await getStockQuote(holding.symbol);
        } catch (err) {
          currentPrice = holding.averageBuyPrice;
        }

        return {
          symbol: base.symbol,
          companyName: base.companyName,
          quantity: base.quantity,
          averageBuyPrice: base.averageBuyPrice,
          currentPrice,
        };
      })
    );

    res.json({
      success: true,
      data: enrichedHoldings,
    });
  } catch (err) {
    next(err);
  }
};

// BUY STOCK
const buyStock = async (req, res, next) => {
  try {
    const userId = req.user.id;
    let { symbol, quantity } = req.body;

    // Validation
    if (!symbol || !quantity || quantity <= 0 || !Number.isInteger(quantity)) {
      return res.status(400).json({
        success: false,
        message: "Invalid symbol or quantity",
      });
    }

    symbol = symbol.toUpperCase();

    const price = await getStockQuote(symbol);
    const totalCost = Math.round(price * quantity * 100) / 100;

    const user = await User.findById(userId);

    if (user.virtualBalance < totalCost) {
      return res.status(400).json({
        success: false,
        message: "Insufficient funds",
      });
    }

    const balanceBefore = user.virtualBalance;
    user.virtualBalance = Math.round((user.virtualBalance - totalCost) * 100) / 100;
    const balanceAfter = user.virtualBalance;

    await user.save();

    let portfolio = await Portfolio.findOne({ userId });

    if (!portfolio) {
      portfolio = new Portfolio({
        userId,
        holdings: [],
      });
    }

    const existingHolding = portfolio.holdings.find(
      (h) => h.symbol === symbol
    );

    if (existingHolding) {
      const newQuantity = existingHolding.quantity + quantity;

      const newAvgPrice =
        ((existingHolding.quantity * existingHolding.averageBuyPrice) +
          (quantity * price)) /
        newQuantity;

      existingHolding.quantity = newQuantity;
      existingHolding.averageBuyPrice =
        Math.round(newAvgPrice * 100) / 100;
    } else {
      portfolio.holdings.push({
        symbol,
        companyName: symbol,
        quantity,
        averageBuyPrice: Math.round(price * 100) / 100,
      });
    }

    await portfolio.save();

    await Transaction.create({
      userId,
      symbol,
      type: "BUY",
      quantity,
      priceAtTime: Math.round(price * 100) / 100,
      totalAmount: totalCost,
      balanceBefore,
      balanceAfter,
    });

    res.json({
      success: true,
      data: {
        balance: balanceAfter,
        symbol,
        quantity,
      },
    });
  } catch (err) {
    next(err);
  }
};

// SELL STOCK
const sellStock = async (req, res, next) => {
  try {
    const userId = req.user.id;
    let { symbol, quantity } = req.body;

    // Validation
    if (!symbol || !quantity || quantity <= 0 || !Number.isInteger(quantity)) {
      return res.status(400).json({
        success: false,
        message: "Invalid symbol or quantity",
      });
    }

    symbol = symbol.toUpperCase();

    const portfolio = await Portfolio.findOne({ userId });

    if (!portfolio) {
      return res.status(400).json({
        success: false,
        message: "You do not own this stock",
      });
    }

    const holding = portfolio.holdings.find(
      (h) => h.symbol === symbol
    );

    if (!holding) {
      return res.status(400).json({
        success: false,
        message: "You do not own this stock",
      });
    }

    if (holding.quantity < quantity) {
      return res.status(400).json({
        success: false,
        message: "Insufficient shares",
      });
    }

    const price = await getStockQuote(symbol);
    const totalProceeds = Math.round(price * quantity * 100) / 100;

    const user = await User.findById(userId);

    const balanceBefore = user.virtualBalance;
    user.virtualBalance = Math.round((user.virtualBalance + totalProceeds) * 100) / 100;
    const balanceAfter = user.virtualBalance;

    await user.save();

    if (holding.quantity === quantity) {
      portfolio.holdings = portfolio.holdings.filter(
        (h) => h.symbol !== symbol
      );
    } else {
      holding.quantity -= quantity;
    }

    await portfolio.save();

    await Transaction.create({
      userId,
      symbol,
      type: "SELL",
      quantity,
      priceAtTime: Math.round(price * 100) / 100,
      totalAmount: totalProceeds,
      balanceBefore,
      balanceAfter,
    });

    res.json({
      success: true,
      data: {
        balance: balanceAfter,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getPortfolio,
  buyStock,
  sellStock,
};