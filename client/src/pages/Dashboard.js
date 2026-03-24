import React from 'react';
import TransactionTable from '../components/TransactionTable';
import { transactionData } from '../mockData/transactionData';
import './Dashboard.css';

const Dashboard = () => {
  
  const recentTransactions = [...transactionData]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <div className="dashboard-container">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="summary-cards">
        <div className="card">
          <h3>Virtual Balance</h3>
          <p className="card-value">$100,000.00</p>
        </div>
        <div className="card">
          <h3>Portfolio Value</h3>
          <p className="card-value">$15,430.25</p>
        </div>
        <div className="card">
          <h3>Total Profit/Loss</h3>
          {}
          <p className="card-value positive">+$430.25</p>
        </div>
      </div>

      <div className="recent-transactions-section">
        <h2>Recent Transactions</h2>
        <TransactionTable transactions={recentTransactions} />
      </div>
    </div>
  );
};

export default Dashboard;