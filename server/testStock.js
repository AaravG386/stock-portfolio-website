require("dotenv").config();

const { getStockQuote } = require("./services/stockService");

getStockQuote("AAPL")
  .then((price) => {
    console.log("Stock Price:", price);
  })
  .catch((err) => {
    console.error("Error:", err.message);
  });