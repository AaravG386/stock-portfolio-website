import React from 'react';
import './PortfolioTable.css';

const PortfolioTable = ({ holdings }) => {
  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Company Name</th>
            <th>Quantity</th>
            <th>Average Buy Price</th>
            <th>Current Price</th>
            <th>Total Value</th>
            <th>Profit/Loss</th>
          </tr>
        </thead>
        <tbody>
          {/* Added '?' to prevent crashes if holdings is ever undefined */}
          {holdings?.map((stock) => {
            const qty = Number(stock.quantity) || 0;
            const avgPrice = Number(stock.averageBuyPrice) || 0;
            const currentPrice = Number(stock.currentPrice) || 0;
            
            // Internal Table Math
            const totalValue = qty * currentPrice;
            const profitLoss = totalValue - (qty * avgPrice);
            const isNegative = profitLoss < 0;

            // Changed key from index to stock.symbol for better React performance
            return (
              <tr key={stock.symbol}>
                <td><strong>{stock.symbol}</strong></td>
                <td>{stock.companyName || stock.symbol}</td>
                <td>{qty}</td>
                <td>${avgPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                
                <td>${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                
                <td className={isNegative ? 'negative' : 'positive'}>
                  {isNegative ? '-' : '+'}${Math.abs(profitLoss).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PortfolioTable;