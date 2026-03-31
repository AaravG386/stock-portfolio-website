import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PortfolioTable from '../components/PortfolioTable';

const Portfolio = () => {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPortfolioData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/');
        return;
      }

      try {
        const portResponse = await axios.get('http://localhost:5000/api/portfolio', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // The backend now provides the fully enriched data (including currentPrice)
        const enrichedHoldings = portResponse.data.data || [];

        setHoldings(enrichedHoldings);
      } catch (err) {
        console.error("Portfolio Fetch Error:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/');
        } else {
          setError('Failed to load portfolio.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioData();
  }, [navigate]);

  // --- Top Card Calculations ---
  const totalInvested = holdings.reduce((sum, s) => sum + (Number(s.averageBuyPrice || 0) * Number(s.quantity || 0)), 0);
  
  const totalCurrentValue = holdings.reduce((sum, s) => {
    const price = Number(s.currentPrice) || Number(s.averageBuyPrice) || 0;
    return sum + (price * Number(s.quantity || 0));
  }, 0);

  const totalReturns = totalCurrentValue - totalInvested;
  const returnPct = totalInvested > 0 ? (totalReturns / totalInvested) * 100 : 0;

  if (loading) return <div className="main-content"><h2 style={{textAlign:'center', color:'var(--text-gray)', marginTop: '3rem'}}>Loading Market Data...</h2></div>;

  return (
    <div className="main-content">
      <h1 className="page-title">My Portfolio</h1>

      {holdings.length > 0 && (
        <div className="summary-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="card">
            <h3>Current Portfolio Value</h3>
            <p className="card-value">${totalCurrentValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="card">
            <h3>Total Invested</h3>
            <p className="card-value">${totalInvested.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="card">
            <h3>Total Returns</h3>
            <p className={`card-value ${totalReturns >= 0 ? 'positive' : 'negative'}`}>
              {totalReturns >= 0 ? '+' : '-'}${Math.abs(totalReturns).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              <span style={{ fontSize: '1rem', marginLeft: '8px' }}>({returnPct.toFixed(2)}%)</span>
            </p>
          </div>
        </div>
      )}

      <div className="portfolio-list">
        {holdings.length > 0 ? (
          <PortfolioTable holdings={holdings} />
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--text-gray)' }}>Your portfolio is currently empty.</p>
          </div>
        )}
      </div>
      
      {error && <p style={{color: 'var(--negative-red)', textAlign: 'center', marginTop: '1rem'}}>{error}</p>}
    </div>
  );
};

export default Portfolio;