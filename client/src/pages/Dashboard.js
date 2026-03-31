import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import TransactionTable from '../components/TransactionTable';
import './Dashboard.css';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [indices, setIndices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [indicesLoading, setIndicesLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/');
        return;
      }

      try {
        // Clear error at start of attempt
        setError(''); 
        
        const [userRes, txRes] = await Promise.all([
          axios.get('http://localhost:5000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get('http://localhost:5000/api/transactions', {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        // Ensure we are accessing the data correctly based on your backend structure
        const userData = userRes.data.data || userRes.data;
        const txData = txRes.data.data || txRes.data || [];

        setUser(userData);
        const sortedTx = [...txData].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setRecentTransactions(sortedTx.slice(0, 3));
        
        // If we got here, critical data is loaded, so clear any error
        setError(''); 
      } catch (err) {
        console.error("Dashboard data fetch error:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/');
        } else {
          setError('Failed to load dashboard data.');
        }
      } finally {
        setLoading(false);
      }
    };

    const fetchIndices = async () => {
      const token = localStorage.getItem('token');
      try {
        const indexRes = await axios.get('http://localhost:5000/api/stocks/indices', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (indexRes.data.success) {
          setIndices(indexRes.data.data);
        }
      } catch (err) {
        console.error("Indices fetch failed:", err);
        // We don't set the main 'error' state here so the whole dashboard 
        // doesn't look "broken" just because market indices failed.
      } finally {
        setIndicesLoading(false);
      }
    };

    fetchDashboardData();
    fetchIndices();
  }, [navigate]);

  if (loading) {
    return (
      <div className="dashboard-container">
        <h2 style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-gray)' }}>
          Loading Dashboard...
        </h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1 className="page-title">Welcome, {user?.username}!</h1>
      
      {/* Hero Balance Card */}
      <div className="summary-cards">
        <div className="card">
          <h3>Virtual Balance</h3>
          <p className="card-value">
            ${user?.virtualBalance?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Market Indices Section */}
      <div className="indices-section" style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '1rem' }}>Market Watch</h2>
        {indicesLoading ? (
          <p style={{ color: 'var(--text-gray)' }}>Updating market data...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {indices.map((index) => (
              <div key={index.symbol} className="card" style={{ padding: '1.25rem', textAlign: 'left' }}>
                <h3 style={{ fontSize: '0.75rem', marginBottom: '0.5rem' }}>{index.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                    ${index.current.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <span className={index.change >= 0 ? 'positive' : 'negative'} style={{ fontSize: '0.9rem' }}>
                    {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Transactions */}
      <div className="recent-transactions">
        <h2>Recent Transactions</h2>
        {recentTransactions.length > 0 ? (
          <TransactionTable transactions={recentTransactions} />
        ) : (
          <p style={{ color: 'var(--text-gray)' }}>No recent activity.</p>
        )}
      </div>

      {/* Only show error if critical data (user) is missing and error exists */}
      {error && !user && (
        <div style={{ color: 'var(--negative-red)', textAlign: 'center', marginTop: '2rem', padding: '1rem', background: 'rgba(244, 63, 94, 0.1)', borderRadius: '8px' }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default Dashboard;