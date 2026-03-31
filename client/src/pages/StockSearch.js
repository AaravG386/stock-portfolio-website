import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const StockSearch = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const token = localStorage.getItem('token');
    if (!token) { navigate('/'); return; }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await axios.get(`http://localhost:5000/api/stocks/detail/${query.trim()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResult(res.data.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/');
      } else {
        setError(err.response?.data?.message || 'Symbol not found or API error.');
      }
    } finally {
      setLoading(false);
    }
  };

  const q = result?.quote;
  const isUp = q?.change >= 0;

  return (
    <div className="main-content">
      <h1 className="page-title">Market Screener</h1>

      {/* 1. Polished Search Console */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', alignItems: 'stretch', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Enter symbol (e.g. AAPL, TSLA)"
            value={query}
            onChange={(e) => setQuery(e.target.value.toUpperCase())}
            style={{
              flex: '1 1 300px',
              padding: '1.2rem 1.5rem',
              backgroundColor: 'rgba(11, 17, 32, 0.5)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-light)',
              borderRadius: '8px',
              fontSize: '1.1rem',
              outline: 'none',
              fontFamily: 'var(--font-family)',
              textTransform: 'uppercase'
            }}
          />
          <button 
            type="submit" 
            disabled={loading}
            style={{
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              color: 'var(--primary-navy)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              padding: '0 2.5rem',
              borderRadius: '8px',
              fontWeight: '700',
              fontSize: '1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              transition: 'all 0.2s ease',
              opacity: loading ? 0.7 : 1,
              flex: '0 0 auto'
            }}
            onMouseOver={(e) => {
              if(!loading) {
                e.target.style.backgroundColor = 'var(--primary-navy)';
                e.target.style.color = 'white';
                e.target.style.boxShadow = '0 0 15px rgba(99, 102, 241, 0.4)';
              }
            }}
            onMouseOut={(e) => {
              if(!loading) {
                e.target.style.backgroundColor = 'rgba(99, 102, 241, 0.1)';
                e.target.style.color = 'var(--primary-navy)';
                e.target.style.boxShadow = 'none';
              }
            }}
          >
            {loading ? 'Scanning...' : 'Search'}
          </button>
        </form>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{ padding: '1rem', backgroundColor: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)', color: 'var(--negative-red)', borderRadius: '8px', textAlign: 'center', marginBottom: '2rem', fontWeight: '500' }}>
          {error}
        </div>
      )}

      {/* Results Section */}
      {result && q && (
        <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
          
          {/* 2. The 7 Data Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
            
            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: '600' }}>Symbol</span>
              <span style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--text-light)' }}>{result.symbol}</span>
            </div>

            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: '600' }}>Current Price</span>
              <span style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--text-light)' }}>${q.current?.toFixed(2)}</span>
            </div>

            {/* Tinted Change Card */}
            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', border: `1px solid ${isUp ? 'rgba(16, 185, 129, 0.3)' : 'rgba(244, 63, 94, 0.3)'}`, backgroundColor: isUp ? 'rgba(16, 185, 129, 0.05)' : 'rgba(244, 63, 94, 0.05)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: '600' }}>24h Change</span>
              <span style={{ fontSize: '1.6rem', fontWeight: '700', color: isUp ? 'var(--positive-green)' : 'var(--negative-red)' }}>
                {isUp ? '+' : ''}{q.change?.toFixed(2)} <span style={{ fontSize: '1rem', opacity: 0.8 }}>({isUp ? '+' : ''}{q.changePercent?.toFixed(2)}%)</span>
              </span>
            </div>

            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: '600' }}>Open</span>
              <span style={{ fontSize: '1.4rem', fontWeight: '600', color: 'var(--text-light)' }}>${q.open?.toFixed(2)}</span>
            </div>

            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: '600' }}>High</span>
              <span style={{ fontSize: '1.4rem', fontWeight: '600', color: 'var(--text-light)' }}>${q.high?.toFixed(2)}</span>
            </div>

            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: '600' }}>Low</span>
              <span style={{ fontSize: '1.4rem', fontWeight: '600', color: 'var(--text-light)' }}>${q.low?.toFixed(2)}</span>
            </div>

            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: '600' }}>Prev Close</span>
              <span style={{ fontSize: '1.4rem', fontWeight: '600', color: 'var(--text-light)' }}>${q.previousClose?.toFixed(2)}</span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default StockSearch;