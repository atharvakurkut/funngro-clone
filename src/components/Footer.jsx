import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>EARN</h3>
          <ul>
            <li><a href="#how-it-works">How it works</a></li>
            <li><a href="#stories">Stories</a></li>
            <li><a href="#arcade">Arcade</a></li>
            <li><a href="#shelancer">SheLancer</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>BRANDS</h3>
          <ul>
            <li><a href="#for-brands">For brands</a></li>
            <li><a href="#contact-sales">Contact sales</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>COMPANY</h3>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#press">Press</a></li>
            <li><a href="#trust">Trust & safety</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>LEGAL</h3>
          <ul>
            <li><a href="#privacy">Privacy policy</a></li>
            <li><a href="#terms">Terms & conditions</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <h3>FOLLOW US</h3>
          <div className="social-links">
            <a href="https://instagram.com/funngro" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://linkedin.com/company/funngro" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://youtube.com/@funngro" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="https://twitter.com/funngro" target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Funngro. Made in India.</p>
        <p>★ 4.2 PLAY STORE · 70 LAKH+ YOUNG INDIANS · 🦈 SHARK TANK INDIA S2</p>
      </div>
    </footer>
  );
}

export default Footer;
