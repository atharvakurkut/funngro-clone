import React from 'react';
import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Get paid by brands <span>YOU</span> already love.</h1>
        <p className="hero-subtitle">Real brands. Real rupees. Every day.</p>
        <div className="hero-stats">
          <div className="stat">
            <h3>5,000+</h3>
            <p>REAL INDIAN BRANDS</p>
          </div>
          <div className="stat">
            <h3>70 Lakh+</h3>
            <p>YOUNG INDIANS EARNING</p>
          </div>
          <div className="stat">
            <h3>1,000+</h3>
            <p>LIVE PROJECTS RIGHT NOW</p>
          </div>
          <div className="stat">
            <h3>12+</h3>
            <p>WORK CATEGORIES</p>
          </div>
        </div>
        <div className="hero-cta">
          <button className="btn-primary">Download App</button>
          <button className="btn-secondary">See How It Works</button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="phone-mockup">
          <img src="https://via.placeholder.com/300x600?text=App+Interface" alt="Funngro App" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
