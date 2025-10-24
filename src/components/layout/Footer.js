import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Adombire Press</h3>
            <p>Your trusted source for technology insights, lifestyle tips, and breaking news. Delivering quality content since 2025.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/categories">Categories</Link>
              <Link to="/search">Search</Link>
              <Link to="/login">Login</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Adombire Press. Built with passion and modern technology.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;