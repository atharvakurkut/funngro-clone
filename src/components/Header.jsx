import React from 'react';
import '../styles/Header.css';

function Header({ setCurrentPage, currentPage }) {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="logo" onClick={() => setCurrentPage('home')} style={{ cursor: 'pointer' }}>
          <h1>Funngro</h1>
        </div>
        <ul className="nav-links">
          <li><a href="#earn" onClick={() => setCurrentPage('home')}>Earn</a></li>
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#stories">Stories</a></li>
          <li><a href="#teen" onClick={() => setCurrentPage('teen')}>For Teens</a></li>
          <li><a href="#company" onClick={() => setCurrentPage('company')}>Company</a></li>
        </ul>
        <div className="cta-button">
          <button className="download-btn">Download App</button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
