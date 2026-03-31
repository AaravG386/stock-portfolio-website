import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Trade.css';

const Trade = () => {
  const [symbol, setSymbol] = useState('');
  const [quantity, setQuantity] = useState('');
  const [quote, setQuote] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [processingTrade, setProcessingTrade] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
    }
  }, [navigate]);

  const handleGetQuote = async () => {
    setMessage({ text: '', type: '' });
    setQuote(null);

    if (!symbol.trim()) {
      setMessage({ text: 'Please enter a stock symbol to get a quote.', type: 'error' });
      return;
    }

    const token = localStorage.getItem('token');
    try {
      setLoadingQuote(true);
      const response = await axios.get(`http://localhost:5000/api/stocks/quote/${symbol.toUpperCase()}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const currentPrice = response.data.data.price;
      setQuote(currentPrice);
      
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/');
      } else {
        setMessage({ 
          text: err.response?.data?.message || 'Failed to fetch quote. Please check the symbol.', 
          type: 'error' 
        });
      }
    } finally {
      setLoadingQuote(false);
    }
  };

  const handleTrade = async (type) => {
    setMessage({ text: '', type: '' });

    if (!symbol.trim() || !quantity || Number(quantity) <= 0) {
      setMessage({ text: 'Please enter a valid stock symbol and quantity.', type: 'error' });
      return;
    }

    const token = localStorage.getItem('token');
    setProcessingTrade(true);
    try {
      const endpoint = type === 'BUY' ? '/api/portfolio/buy' : '/api/portfolio/sell';
      
      const response = await axios.post(`http://localhost:5000${endpoint}`, {
        symbol: symbol.toUpperCase(),
        quantity: Number(quantity)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage({
        text: response.data.message || `Successfully ${type === 'BUY' ? 'bought' : 'sold'} ${quantity} shares of ${symbol.toUpperCase()}`,
        type: 'success'
      });

      setSymbol('');
      setQuantity('');
      setQuote(null);

    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/');
      } else {
        setMessage({ 
          text: err.response?.data?.message || `${type} order failed. Please try again.`, 
          type: 'error' 
        });
      }
    } finally {
      setProcessingTrade(false);
    }
  };

  return (
    <div className="trade-container">
      <h1 className="page-title">Trade Stocks</h1>
      
      <div className="trade-card">
        <div className="trade-form">
          <div className="form-group">
            <label htmlFor="symbol">Stock Symbol</label>
            <div className="symbol-input-group">
              <input 
                type="text" 
                id="symbol"
                value={symbol}
                onChange={(e) => {
                  setSymbol(e.target.value.toUpperCase());
                  setQuote(null);
                }}
                placeholder="e.g. AAPL"
                autoComplete="off"
              />
              <button 
                type="button"
                className="btn-quote"
                onClick={handleGetQuote}
                disabled={loadingQuote || !symbol.trim()}
              >
                {loadingQuote ? 'Loading...' : 'Get Quote'}
              </button>
            </div>
          </div>

          {/* Styled Quote Display */}
          {quote !== null && (
            <div className="trade-message success" style={{ marginBottom: '1.5rem' }}>
              <span style={{ color: 'var(--text-gray)' }}>Current Market Price: </span>
              <strong>
                ${Number(quote).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </strong>
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <input 
              type="number" 
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter number of shares"
              min="1"
            />
          </div>

          <div className="trade-buttons">
            <button 
              className="btn-trade btn-buy" 
              onClick={() => handleTrade('BUY')}
              disabled={processingTrade}
            >
              {processingTrade ? 'Processing...' : 'Buy'}
            </button>
            <button 
              className="btn-trade btn-sell" 
              onClick={() => handleTrade('SELL')}
              disabled={processingTrade}
            >
              {processingTrade ? 'Processing...' : 'Sell'}
            </button>
          </div>
        </div>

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