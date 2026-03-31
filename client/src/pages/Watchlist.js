import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [newSymbol, setNewSymbol] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchWatchlist = async () => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/'); return; }
    try {
      const res = await axios.get('http://localhost:5000/api/watchlist', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setWatchlist(res.data.data || []);
    } catch (err) {
      if (err.response?.status === 401) return navigate('/');
      setError('Failed to load watchlist.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, [navigate]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newSymbol.trim()) return;
    try {
      setError('');
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/watchlist', { symbol: newSymbol }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewSymbol('');
      fetchWatchlist(); // Refresh list after adding
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add symbol.');
    }
  };

  const handleRemove = async (symbol) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/watchlist/${symbol}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchWatchlist(); // Refresh list after removing
    } catch (err) {
      setError('Failed to remove symbol.');
    }
  };

  if (loading) return <div className="main-content"><h2 style={{textAlign:'center', color:'var(--text-gray)'}}>Loading Watchlist...</h2></div>;

  return (
    <div className="main-content">
      <h1 className="page-title">My Watchlist</h1>

      {/* Add to Watchlist Form */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '1rem', alignItems: 'stretch', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Add symbol (e.g. AAPL)"
            value={newSymbol}
            onChange={(e) => setNewSymbol(e.target.value.toUpperCase())}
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
          <button type="submit" style={{ 
              backgroundColor: 'var(--primary-navy)', 
              color: 'white', 
              border: 'none', 
              padding: '0 2.5rem', 
              borderRadius: '8px', 
              fontWeight: '700', 
              fontSize: '1rem', 
              cursor: 'pointer',
              flex: '0 0 auto' 
            }}>
            + Add to Watchlist
          </button>
        </form>
        {error && <p style={{ color: 'var(--negative-red)', marginTop: '1rem' }}>{error}</p>}
      </div>

      {/* Watchlist Grid */}
      {watchlist.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {watchlist.map((item) => {
            const isUp = item.change >= 0;
            return (
              <div key={item.symbol} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--text-light)' }}>{item.symbol}</h2>
                  <button onClick={() => handleRemove(item.symbol)} style={{ background: 'transparent', border: 'none', color: 'var(--text-gray)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)', display: 'block', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Current Price</span>
                    <span style={{ fontSize: '1.8rem', fontWeight: '700' }}>
                      {item.current !== null ? `$${item.current.toFixed(2)}` : '--'}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: '600', color: isUp ? 'var(--positive-green)' : 'var(--negative-red)' }}>
                      {item.change !== null ? `${isUp ? '+' : ''}${item.change.toFixed(2)}` : ''}
                    </span>
                    <br />
                    <span style={{ fontSize: '0.9rem', color: isUp ? 'var(--positive-green)' : 'var(--negative-red)', opacity: 0.8 }}>
                      {item.changePercent !== null ? `(${isUp ? '+' : ''}${item.changePercent.toFixed(2)}%)` : '--'}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => navigate('/trade')} 
                  style={{ width: '100%', padding: '0.8rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-navy)', border: '1px solid rgba(99, 102, 241, 0.4)', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s ease' }}
                  onMouseOver={(e) => { e.target.style.backgroundColor = 'var(--primary-navy)'; e.target.style.color = 'white'; }}
                  onMouseOut={(e) => { e.target.style.backgroundColor = 'rgba(99, 102, 241, 0.1)'; e.target.style.color = 'var(--primary-navy)'; }}
                >
                  Trade {item.symbol}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <p style={{ color: 'var(--text-gray)' }}>Your watchlist is empty. Add a symbol above to start tracking!</p>
        </div>
      )}
    </div>
  );
};

export default Watchlist;