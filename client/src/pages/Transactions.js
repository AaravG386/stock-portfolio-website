import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import TransactionTable from '../components/TransactionTable';
import './Transactions.css';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTransactions = async () => {
      // 1. Check for the JWT token
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/'); // Redirect to login if not authenticated
        return;
      }

      try {
        // 2. Fetch transaction history from the backend
        const response = await axios.get('http://localhost:5000/api/transactions', {
          headers: { Authorization: `Bearer ${token}` }
        });

        // 3. Sort transactions by timestamp (newest first)
        const sortedTransactions = (response.data.data || []).sort(
          (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
        );
        
        setTransactions(sortedTransactions);
      } catch (err) {
        console.error('Transactions fetch error:', err);
        // Handle expired or invalid token
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('token');
          navigate('/');
        } else {
          setError('Failed to load transaction history. Please try again later.');
        }
      } finally {
        setLoading(false); // Turn off loading spinner
      }
    };

    fetchTransactions();
  }, [navigate]);

  // Render the loading state
  if (loading) {
    return (
      <div className="transactions-container">
        <h2 style={{ textAlign: 'center', marginTop: '3rem' }}>Loading Transactions...</h2>
      </div>
    );
  }

  // Render the error state
  if (error) {
    return (
      <div className="transactions-container">
        <div className="error-message" style={{ color: 'red', textAlign: 'center', marginTop: '2rem' }}>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="transactions-container">
      <h1 className="page-title">Transaction History</h1>
      
      {/* Show the table if transactions exist, otherwise show an empty state message */}
      {transactions.length > 0 ? (
        <TransactionTable transactions={transactions} />
      ) : (
        <div style={{ textAlign: 'center', marginTop: '3rem', padding: '2rem', backgroundColor: 'var(--card-bg)', borderRadius: '8px' }}>
          <h2>No transactions yet</h2>
          <p style={{ color: 'var(--text-gray)', marginTop: '1rem' }}>
            Your trade history will appear here once you buy or sell a stock.
          </p>
        </div>
      )}
    </div>
  );
};

export default Transactions;