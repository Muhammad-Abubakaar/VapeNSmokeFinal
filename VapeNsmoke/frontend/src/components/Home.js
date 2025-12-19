import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content fade-in">
        <h1 className="home-title">Vape N Smoke</h1>
        <p className="home-subtitle">Premium Vapes, E-Liquids & Accessories</p>
        <div className="home-buttons">
          <button
            className="home-btn user-btn"
            onClick={() => navigate('/user')}
          >
            <span>Shop Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;

