import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Portfolio from './pages/Portfolio';
import Trade from './pages/Trade';
import Transactions from './pages/Transactions';
import StockSearch from './pages/StockSearch';
import Watchlist from './pages/Watchlist'; // ✅ IMPORT ADDED
import Profile from './pages/Profile';     // ✅ IMPORT ADDED
import './App.css';

function AppContent() {
  const location = useLocation();
  
  // Hide Navbar if the current path is '/' (Login) OR '/register'
  const showNavbar = location.pathname !== '/' && location.pathname !== '/register';

  return (
    <div className="app-container">
      {showNavbar && <Navbar />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/trade" element={<Trade />} />
          <Route path="/search" element={<StockSearch />} />
          <Route path="/transactions" element={<Transactions />} />
          
          {/* ✅ ROUTES ADDED HERE */}
          <Route path="/watchlist" element={<Watchlist />} /> 
          <Route path="/profile" element={<Profile />} /> 
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;