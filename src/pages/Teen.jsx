import React from 'react';
import '../styles/Teen.css';

function Teen() {
  return (
    <div className="teen-page">
      {/* Hero Section */}
      <section className="teen-hero">
        <h1>Teen Creators & Influencers</h1>
        <p className="lead">Turn Your Influence Into Real Income</p>
        <p className="description">
          You've got the influence. Brands want your voice. Funngro connects you with 5,000+ brands looking for authentic creators.
        </p>
        <button className="btn-primary">Start Creating</button>
      </section>

      {/* Why Teens Section */}
      <section className="why-teens">
        <h2>Why Teens Choose Funngro</h2>
        <div className="why-grid">
          <div className="why-card">
            <h3>🎬 Create What You Love</h3>
            <p>Reels, posts, blogs, photos - use your existing content creation skills to earn</p>
          </div>
          <div className="why-card">
            <h3>💰 Real Money Fast</h3>
            <p>Get paid in under 24 hours via UPI. No waiting, no hassle.</p>
          </div>
          <div className="why-card">
            <h3>🎯 Your Tier, Your Rate</h3>
            <p>Starter ₹100, Growth ₹1,000+, Pro ₹10,000+. Earnings scale with your tier.</p>
          </div>
          <div className="why-card">
            <h3>🤝 Work With Your Fave Brands</h3>
            <p>Partner with Paytm, ICICI, Kotak, and 4,997 other brands you already know.</p>
          </div>
          <div className="why-card">
            <h3>📈 Build Your Business</h3>
            <p>Start as a creator, grow into a leader. Earn up to ₹15,000+/month at the top.</p>
          </div>
          <div className="why-card">
            <h3>🔐 100% Safe & Trusted</h3>
            <p>4.2★ rating. 70 lakh users. Shark Tank backed. Your safety is our priority.</p>
          </div>
        </div>
      </section>

      {/* Content Types */}
      <section className="content-types">
        <h2>Types of Campaigns For Creators</h2>
        
        <div className="content-type">
          <h3>01. Reel Creation</h3>
          <p>Create trending short videos for brands. Show your creativity. Get paid instantly.</p>
          <span className="earning-range">₹500 - ₹5,000+ per video</span>
        </div>

        <div className="content-type">
          <h3>02. Influencer Briefs</h3>
          <p>Brands request specific content from you. You create it. You get paid.</p>
          <span className="earning-range">₹1,000 - ₹10,000+ per brief</span>
        </div>

        <div className="content-type">
          <h3>03. Product Sampling</h3>
          <p>Receive products. Create content. Genuine reviews earn you more.</p>
          <span className="earning-range">₹500 - ₹2,000+ per post</span>
        </div>

        <div className="content-type">
          <h3>04. Referral Campaigns</h3>
          <p>Invite friends. They sign up. You earn. Simple commission structure.</p>
          <span className="earning-range">₹100 - ₹1,000+ per referral</span>
        </div>
      </section>

      {/* Success Stories */}
      <section className="teen-stories">
        <h2>Teen Success Stories</h2>
        
        <div className="stories-grid">
          <div className="story-card">
            <h3>From Student to Content Pro</h3>
            <p className="story-meta">Age 16 • Delhi</p>
            <p className="story-quote">
              "Started with ₹50/task. Now I earn ₹8,000+ monthly just from content creation. 
              Funngro taught me how to monetize my skills."
            </p>
            <p className="story-earnings">₹3,90,000+ total earned</p>
          </div>

          <div className="story-card">
            <h3>Building My Creator Career</h3>
            <p className="story-meta">Age 19 • Mumbai</p>
            <p className="story-quote">
              "I thought earning apps were fake until Funngro. First payment was instant. 
              Now I'm thinking about this as my main income."
            </p>
            <p className="story-earnings">₹2,25,000+ total earned</p>
          </div>

          <div className="story-card">
            <h3>Learned & Leveled Up</h3>
            <p className="story-meta">Age 17 • Bangalore</p>
            <p className="story-quote">
              "Funngro is like a masterclass in content creation. I learned how brands think, 
              what they want, and how to deliver. Now I lead other creators."
            </p>
            <p className="story-earnings">Leads 15+ creators</p>
          </div>
        </div>
      </section>

      {/* Creator Benefits */}
      <section className="creator-benefits">
        <h2>Exclusive Creator Benefits</h2>
        
        <div className="benefits-list">
          <div className="benefit">
            <span className="benefit-icon">✓</span>
            <h3>Creator Dashboard</h3>
            <p>Track your earnings, views, and engagement in real-time</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">✓</span>
            <h3>Direct Brand Briefs</h3>
            <p>Brands request content directly from top creators</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">✓</span>
            <h3>Mentorship Program</h3>
            <p>Learn directly from Funngro founders and expert creators</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">✓</span>
            <h3>Creator Community</h3>
            <p>Network with 70 lakh+ young Indians. Share tips. Grow together.</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">✓</span>
            <h3>Early Access</h3>
            <p>Get first access to high-paying premium campaigns</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">✓</span>
            <h3>Instant Payouts</h3>
            <p>Get paid in under 24 hours to UPI or bank account</p>
          </div>
        </div>
      </section>

      {/* How to Get Started */}
      <section className="teen-get-started">
        <h2>How to Get Started as a Creator</h2>
        
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Download the App</h3>
            <p>Get Funngro from Play Store or App Store</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Complete Your Profile</h3>
            <p>Add your best work, social media links, and bio</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Browse Creator Campaigns</h3>
            <p>Find campaigns that match your style and audience</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Create & Submit</h3>
            <p>Make content and submit for brand approval</p>
          </div>
          <div className="step">
            <div className="step-number">5</div>
            <h3>Get Approved & Earn</h3>
            <p>Once approved, get paid instantly to your account</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="teen-faq">
        <h2>Frequently Asked Questions</h2>
        
        <div className="faq-items">
          <div className="faq-item">
            <h3>Do I need followers to earn?</h3>
            <p>No! Funngro has campaigns for all creator levels. Start with micro-tasks and grow your earnings.</p>
          </div>
          <div className="faq-item">
            <h3>What if my content gets rejected?</h3>
            <p>You get feedback. Learn. Try again. Brands help creators improve and succeed.</p>
          </div>
          <div className="faq-item">
            <h3>How much can I really earn?</h3>
            <p>Depends on your tier and effort. Average: ₹4,100/mo. Top 5%: ₹18,000+/mo.</p>
          </div>
          <div className="faq-item">
            <h3>Is this legitimate?</h3>
            <p>100%! Shark Tank India backed, 70 lakh users, 4.2★ Play Store rating, real brand partnerships.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="teen-final-cta">
        <h2>Your Creator Journey Starts Now</h2>
        <p>Join 70 lakh young creators already earning with Funngro</p>
        <button className="btn-primary">Download App Free →</button>
        <p className="cta-note">Zero fees. Instant payouts. Real brands.</p>
      </section>
    </div>
  );
}

export default Teen;
