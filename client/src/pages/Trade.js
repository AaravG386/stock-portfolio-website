import React, { useState } from 'react';
import './Trade.css';

const Trade = () => {
  const [symbol, setSymbol] = useState('');
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleTrade = (type) => {
    if (!symbol.trim() || !quantity || Number(quantity) <= 0) {
      setMessage({
        text: 'Please enter a stock symbol and quantity',
        type: 'error'
      });
      return;
    }

    const actionText = type === 'BUY' ? 'Buy' : 'Sell';
    setMessage({
      text: `${actionText} order simulated for ${quantity} shares of ${symbol.toUpperCase()}`,
      type: 'success'
    });

    setSymbol('');
    setQuantity('');
  };

  return (
    <div className="trade-container">
      <h1 className="page-title">Trade Stocks</h1>
      
      <div className="trade-card">
        <div className="trade-form">
          <div className="form-group">
            <label htmlFor="symbol">Stock Symbol</label>
            <input 
              type="text" 
              id="symbol"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="e.g. AAPL"
              autoComplete="off"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <input 
              type="number" 
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              min="1"
            />
          </div>

          <div className="trade-buttons">
            <button 
              className="btn-trade btn-buy" 
              onClick={() => handleTrade('BUY')}
            >
              Buy
            </button>
            <button 
              className="btn-trade btn-sell" 
              onClick={() => handleTrade('SELL')}
            >
              Sell
            </button>
          </div>
        </div>

        {}
        {message.text && (
          <div className={`trade-message ${message.type}`}>
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
};

export default Trade;