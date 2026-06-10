import React from 'react';
import '../styles/FeatureShowcase.css';

function FeatureShowcase() {
  const features = [
    {
      number: '01',
      title: 'Today\'s brand drops, sorted for you',
      description: 'Toluna — Complete Survey & Earn. Promote ICICI. Shadow Ninja. New campaigns matched to your tier — every morning.'
    },
    {
      number: '02',
      title: 'Unlock higher-paying tiers',
      description: 'Starter ₹100. Growth ₹1,000+. Pro ₹10,000+. The more you ship, the more brands open up.'
    },
    {
      number: '03',
      title: 'Five tasks. One bonus. Repeat.',
      description: 'Surveys, content, sampling, promotions, app testing — under fifteen minutes each.'
    },
    {
      number: '04',
      title: 'Bronze. Silver. Gold. Platinum.',
      description: 'Silver earns 1.5×. Gold earns 2× and unlocks exclusive briefs. Top of the leaderboard, top of the payout.'
    }
  ];

  return (
    <section className="feature-showcase">
      <h2>FIVE SCREENS. ONE UNINTERRUPTED STORY.</h2>
      <p className="section-subtitle">From the morning open, to the tier-up, to the rupees landing in your bank — swipe through it.</p>
      <div className="features-container">
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <div className="feature-number">{feature.number}</div>
            <div className="feature-phone">
              <img src={`https://via.placeholder.com/250x500?text=Screen+${feature.number}`} alt={`Screen ${feature.number}`} />
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeatureShowcase;
