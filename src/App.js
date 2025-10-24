import React from 'react';
import Layout from './components/layout/Layout';
import './App.css';

function App() {
  return (
    <Layout>
      <div className="home-hero">
        <h1>Welcome to Adombire Press</h1>
        <p>Discover amazing stories, insights, and news from around the world.</p>
        <div className="hero-actions">
          <button className="btn-primary">Explore Posts</button>
          <button className="btn-secondary">Learn More</button>
        </div>
      </div>
    </Layout>
  );
}

export default App;