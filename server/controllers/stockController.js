const { getStockQuote, getIndexQuote, getFullQuote, getCandles } = require("../services/stockService");

const getQuote = async (req, res, next) => {
  try {
    const symbol = req.params.symbol;

    if (!symbol) {
      return res.status(400).json({
        success: false,
        message: "Stock symbol is required",
      });
    }

    const price = await getStockQuote(symbol);

    res.json({
      success: true,
      data: {
        symbol: symbol.toUpperCase(),
        price,
      },
    });
  } catch (err) {
    next(err);
  }
};

const getIndices = async (req, res, next) => {
  try {
    const indices = [
  { name: "S&P 500", symbol: "SPY" },
  { name: "NASDAQ 100", symbol: "QQQ" },
  { name: "Dow Jones", symbol: "DIA" },
];

    const results = await Promise.all(
      indices.map(async (index) => {
        try {
          const data = await getIndexQuote(index.symbol);
          return {
            name: index.name,
            symbol: index.symbol,
            ...data,
          };
        } catch {
          return {
            name: index.name,
            symbol: index.symbol,
            error: "Data unavailable",
          };
        }
      })
    );

    res.json({
      success: true,
      data: results,
    });
  } catch (err) {
    next(err);
  }
};

const getStockDetail = async (req, res, next) => {
  try {
    const symbol = req.params.symbol.toUpperCase();

    const [quote, candles] = await Promise.allSettled([
      getFullQuote(symbol),
      getCandles(symbol),
    ]);

    if (quote.status === "rejected") {
      return res.status(404).json({
        success: false,
        message: quote.reason.message || "Symbol not found",
      });
    }

    res.json({
      success: true,
      data: {
        symbol,
        quote: quote.value,
        candles: candles.status === "fulfilled" ? candles.value : [],
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getQuote,
  getIndices,
  getStockDetail,
};