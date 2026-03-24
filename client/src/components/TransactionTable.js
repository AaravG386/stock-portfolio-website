import React from 'react';
import './TransactionTable.css';

const TransactionTable = ({ transactions }) => {
  return (
    <div className="table-container">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Symbol</th>
            <th>Quantity</th>
            <th>Price Per Share</th>
            <th>Total Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, index) => {
            const typeClass = tx.type === 'BUY' ? 'type-buy' : 'type-sell';
            
            return (
              <tr key={index}>
                <td className={`type-cell ${typeClass}`}>{tx.type}</td>
                <td className="symbol-cell">{tx.symbol}</td>
                <td>{tx.quantity}</td>
                <td>${tx.pricePerShare.toFixed(2)}</td>
                <td>${tx.totalAmount.toFixed(2)}</td>
                <td>{tx.date}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;