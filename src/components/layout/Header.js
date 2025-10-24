import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <h1>🗞️ Adombire Press</h1>
          </Link>
        </div>
        
        <nav className="navigation">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/search">Search</Link>
        </nav>
        
        <div className="auth-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="mobile-menu-btn">
          <span>☰</span>
        </div>
      </div>
    </header>
  );
};

export default Header;