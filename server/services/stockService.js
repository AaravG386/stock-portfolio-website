const axios = require("axios");

const getStockQuote = async (symbol) => {
  try {
    const stockSymbol = symbol.toUpperCase();
    const url = `https://finnhub.io/api/v1/quote?symbol=${stockSymbol}&token=${process.env.FINNHUB_API_KEY}`;
    const response = await axios.get(url);
    const price = response.data.c;

    if (!price || price === 0) {
      throw new Error("Invalid stock symbol or no data available");
    }

    return price;
  } catch (error) {
    throw new Error(error.message || "Error fetching stock data");
  }
};

const getIndexQuote = async (symbol) => {
  try {
    const url = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${process.env.FINNHUB_API_KEY}`;
    const response = await axios.get(url);
    const data = response.data;

    console.log("Finnhub response for", symbol, ":", data);

    if (!data || data.c === undefined) {
      throw new Error("No data available for this index");
    }

    return {
      current: data.c,
      open: data.o,
      high: data.h,
      low: data.l,
      previousClose: data.pc,
      change: data.d,
      changePercent: data.dp,
    };
  } catch (error) {
    throw new Error(error.message || "Error fetching index data");
  }
};

const getFullQuote = async (symbol) => {
  try {
    const url = `https://finnhub.io/api/v1/quote?symbol=${symbol.toUpperCase()}&token=${process.env.FINNHUB_API_KEY}`;
    const response = await axios.get(url);
    const data = response.data;

    if (!data || !data.c || data.c === 0) {
      throw new Error("Invalid symbol or no data available");
    }

    return {
      current: data.c,
      open: data.o,
      high: data.h,
      low: data.l,
      previousClose: data.pc,
      change: data.d,
      changePercent: data.dp,
    };
  } catch (error) {
    throw new Error(error.message || "Error fetching full quote");
  }
};

const getCandles = async (symbol) => {
  try {
    const upperSymbol = symbol.toUpperCase();
    const to = Math.floor(Date.now() / 1000);
    const from = to - 60 * 24 * 60 * 60;

    const url = `https://finnhub.io/api/v1/stock/candle?symbol=${upperSymbol}&resolution=D&from=${from}&to=${to}&token=${process.env.FINNHUB_API_KEY}`;

    const response = await axios.get(url);
    const data = response.data;

    console.log(`[getCandles] Finnhub status for ${upperSymbol}: "${data?.s}"`);

    if (!data || data.s !== "ok") {
      throw new Error(`Finnhub returned status "${data?.s ?? "undefined"}" for ${upperSymbol}`);
    }

    if (!Array.isArray(data.t) || !Array.isArray(data.c)) {
      throw new Error(`Finnhub returned s:"ok" but candle arrays are missing for ${upperSymbol}`);
    }

    const allCandles = data.t.map((unixSeconds, i) => {
      const d = new Date(unixSeconds * 1000);
      const month = d.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
      const day = d.getUTCDate();
      return {
        date: `${month} ${day}`,
        close: data.c[i],
      };
    });

    return allCandles.slice(-30);
  } catch (error) {
    throw new Error(error.message || "Error fetching candle data");
  }
};

module.exports = {
  getStockQuote,
  getIndexQuote,
  getFullQuote,
  getCandles,
};