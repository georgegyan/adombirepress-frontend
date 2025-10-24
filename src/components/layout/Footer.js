import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Adombire Press</h3>
            <p>Your trusted source for news, technology, and lifestyle content.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <a href="/">Home</a>
            <a href="/categories">Categories</a>
            <a href="/about">About</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Adombire Press. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;