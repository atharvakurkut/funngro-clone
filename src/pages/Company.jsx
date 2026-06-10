import React from 'react';
import '../styles/Company.css';

function Company() {
  return (
    <div className="company-page">
      {/* About Section */}
      <section className="about-section">
        <h1>About Funngro</h1>
        <p className="lead">Empowering India's youth to earn real money from brands they love</p>
        
        <div className="about-content">
          <h2>Our Mission</h2>
          <p>
            At Funngro, we believe young India deserves real opportunities. We connect talented individuals 
            with India's biggest brands through authentic tasks - from content creation to brand promotion, 
            referrals to micro-tasks.
          </p>
          
          <h2>Our Story</h2>
          <p>
            Founded with a vision to revolutionize how young Indians earn, Funngro appeared on Shark Tank India 
            Season 2 and received investments from Amit Jain and SucSEED Indovation. Today, over 70 lakh young 
            Indians use Funngro to build real income and influence.
          </p>

          <h2>Impact by Numbers</h2>
          <div className="impact-grid">
            <div className="impact-card">
              <h3>70 Lakh+</h3>
              <p>Young Indians Earning</p>
            </div>
            <div className="impact-card">
              <h3>5,000+</h3>
              <p>Real Brand Partners</p>
            </div>
            <div className="impact-card">
              <h3>₹4,100/mo</h3>
              <p>Average Active User Earning</p>
            </div>
            <div className="impact-card">
              <h3>₹18,000+</h3>
              <p>Top 5% Earning</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="leadership-section">
        <h2>Leadership Team</h2>
        <p className="section-intro">Meet the founders driving Funngro's mission</p>
        
        <div className="team-grid">
          <div className="team-member">
            <div className="member-avatar">👨‍💼</div>
            <h3>Founder & CEO</h3>
            <p>Leading Funngro's vision to transform youth earning in India</p>
          </div>
          <div className="team-member">
            <div className="member-avatar">👨‍💼</div>
            <h3>Co-Founder</h3>
            <p>Building the technology platform that powers 70 lakh users</p>
          </div>
          <div className="team-member">
            <div className="member-avatar">👨‍💼</div>
            <h3>Head of Brands</h3>
            <p>Managing partnerships with 5,000+ leading Indian brands</p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>🎯 Real</h3>
            <p>Real brands. Real work. Real money. No fake promises.</p>
          </div>
          <div className="value-card">
            <h3>⚡ Fast</h3>
            <p>Payout in under 24 hours. Instant UPI transfers.</p>
          </div>
          <div className="value-card">
            <h3>🚀 Progressive</h3>
            <p>Earn more as you grow. From first task to your own business.</p>
          </div>
          <div className="value-card">
            <h3>🔐 Safe</h3>
            <p>Secure platform with trust & safety measures.</p>
          </div>
        </div>
      </section>

      {/* In The News */}
      <section className="news-section">
        <h2>In The News</h2>
        <div className="news-grid">
          <article className="news-item">
            <h3>Featured on Shark Tank India Season 2</h3>
            <p>Funngro pitched its platform to India's leading investors and secured funding from Amit Jain and SucSEED.</p>
          </article>
          <article className="news-item">
            <h3>70 Lakh Young Indians Now Earning</h3>
            <p>Explosive growth as youth discover real earning opportunities through brand campaigns.</p>
          </article>
          <article className="news-item">
            <h3>Trusted Platform for Gen Z</h3>
            <p>4.2★ rating on Play Store with millions of reviews praising real payouts and authentic opportunities.</p>
          </article>
        </div>
      </section>

      {/* CTA Section */}
      <section className="company-cta">
        <h2>Join India's Youth Earning Revolution</h2>
        <p>Start earning with real brands today</p>
        <div className="cta-buttons">
          <button className="btn-primary">Download App</button>
          <button className="btn-secondary">For Brands</button>
        </div>
      </section>
    </div>
  );
}

export default Company;
