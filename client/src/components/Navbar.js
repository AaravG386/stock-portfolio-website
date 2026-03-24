import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1>SPD</h1>
        </div>
        <ul className="navbar-links">
          <li>
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/portfolio" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Portfolio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/trade" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Trade
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/transactions" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Transactions
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;