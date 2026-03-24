import React from 'react';
import PortfolioTable from '../components/PortfolioTable';
import { portfolioData } from '../mockData/portfolioData';
import './Portfolio.css';

const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <h1 className="page-title">My Portfolio</h1>
      <PortfolioTable holdings={portfolioData} />
    </div>
  );
};

export default Portfolio;