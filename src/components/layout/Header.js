import React from  'react';
import 'Header.css';

const Header = () => {
    return(
        <header className="header">
            <div  className="header-container">
                <div className="logo">
                    <h1>Admobire Press</h1>
                </div>
                <nav className="navigation">
                    <a href="/">Home</a>
                    <a href="/categories">Categories</a>
                    <a href="/search">Search</a>
                </nav>
                <div className="auth-links">
                    <a href="/login">Login</a>
                    <a href="/register">Register</a>
                </div>
            </div>
        </header>
    );
};

export default Header