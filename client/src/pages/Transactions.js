import React from 'react';
import TransactionTable from '../components/TransactionTable';
import { transactionData } from '../mockData/transactionData';
import './Transactions.css';

const Transactions = () => {
  const sortedTransactions = [...transactionData].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="transactions-container">
      <h1 className="page-title">Transaction History</h1>
      <TransactionTable transactions={sortedTransactions} />
    </div>
  );
};

export default Transactions;