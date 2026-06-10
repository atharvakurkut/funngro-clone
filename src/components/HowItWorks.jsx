import React from 'react';
import '../styles/HowItWorks.css';

function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Download & sign up',
      description: 'Get the Funngro app. OTP verification, two minutes. You\'re in.'
    },
    {
      number: '02',
      title: 'Pick a brand campaign',
      description: 'Brand promotion, sampling, referrals, influencer briefs — from 5,000+ real brands. Pick what suits you.'
    },
    {
      number: '03',
      title: 'Get paid in UPI or bank',
      description: 'Complete the campaign and receive instant payouts to UPI or bank transfer. Real money.'
    }
  ];

  return (
    <section className="how-it-works">
      <h2>GET STARTED IN 3 SIMPLE STEPS</h2>
      <p className="subtitle">First payout in under twenty-four hours.</p>
      <div className="steps-container">
        {steps.map((step, index) => (
          <div key={index} className="step">
            <div className="step-number">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
