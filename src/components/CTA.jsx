import React from 'react';
import '../styles/CTA.css';

function CTA() {
  return (
    <section className="cta-section">
      <h2>YOUR FIRST RUPEE IS THREE TAPS AWAY.</h2>
      <p>Free forever. Zero fees. Real brands. Real money. Instant UPI.</p>
      <div className="cta-buttons">
        <button className="btn-primary">Google Play →</button>
        <button className="btn-primary">App Store →</button>
      </div>
      <p className="cta-footer">Have questions? <a href="#faq">Read the FAQ</a></p>
    </section>
  );
}

export default CTA;
