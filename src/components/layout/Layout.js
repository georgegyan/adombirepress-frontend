import React from 'react';
import Header from './Header';  // Added ./
import Footer from './Footer';  // Added ./
import './Layout.css';         // Added ./

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;