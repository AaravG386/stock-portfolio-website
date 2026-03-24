import React from 'react';
import './PortfolioTable.css';

const PortfolioTable = ({ holdings }) => {
  return (
    <div className="table-container">
      <table className="portfolio-table">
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
          {holdings.map((stock, index) => {
            
            const totalValue = stock.quantity * stock.currentPrice;
            const profitLoss = (stock.currentPrice - stock.averageBuyPrice) * stock.quantity;
            
          
            const plClass = profitLoss >= 0 ? 'positive' : 'negative';
            const plSign = profitLoss >= 0 ? '+' : '';

            return (
              <tr key={index}>
                <td className="symbol-cell">{stock.symbol}</td>
                <td>{stock.companyName}</td>
                <td>{stock.quantity}</td>
                <td>${stock.averageBuyPrice.toFixed(2)}</td>
                <td>${stock.currentPrice.toFixed(2)}</td>
                <td>${totalValue.toFixed(2)}</td>
                <td className={plClass}>
                  {plSign}${profitLoss.toFixed(2)}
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