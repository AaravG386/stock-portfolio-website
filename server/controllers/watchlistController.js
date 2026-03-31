const Watchlist = require("../models/Watchlist");
const { getFullQuote } = require("../services/stockService");

const getWatchlist = async (req, res) => {
  try {
    const items = await Watchlist.find({ user: req.user.id });

    const enriched = await Promise.all(
      items.map(async (item) => {
        try {
          const quote = await getFullQuote(item.symbol);
          return {
            symbol: item.symbol,
            current: quote.current,
            change: quote.change,
            changePercent: quote.changePercent,
          };
        } catch {
          return {
            symbol: item.symbol,
            current: null,
            change: null,
            changePercent: null,
          };
        }
      })
    );

    res.json({ success: true, data: enriched });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const addToWatchlist = async (req, res) => {
  try {
    const { symbol } = req.body;
    if (!symbol) return res.status(400).json({ success: false, message: "Symbol is required" });

    const upper = symbol.toUpperCase();

    const exists = await Watchlist.findOne({ user: req.user.id, symbol: upper });
    if (exists) return res.status(400).json({ success: false, message: "Already in watchlist" });

    await Watchlist.create({ user: req.user.id, symbol: upper });
    res.json({ success: true, message: `${upper} added to watchlist` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const removeFromWatchlist = async (req, res) => {
  try {
    const { symbol } = req.params;
    await Watchlist.findOneAndDelete({ user: req.user.id, symbol: symbol.toUpperCase() });
    res.json({ success: true, message: `${symbol.toUpperCase()} removed from watchlist` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getWatchlist, addToWatchlist, removeFromWatchlist };