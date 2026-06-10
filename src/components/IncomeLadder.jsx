import React from 'react';
import '../styles/IncomeLadder.css';

function IncomeLadder() {
  const stages = [
    {
      stage: 'STAGE 01 · START',
      title: 'Your First Income',
      description: 'Brand surveys, sampling, simple promotion tasks. Earn your first real income with zero investment.',
      income: '₹1K–₹3K/mo'
    },
    {
      stage: 'STAGE 02 · GROW · POPULAR',
      title: 'Multiply & Influence',
      description: 'Refer friends, build your network, create content. Your earnings multiply as your influence grows.',
      income: '₹3K–₹7K/mo'
    },
    {
      stage: 'STAGE 03 · BUILD',
      title: 'Your Own Business',
      description: 'Run brand promotions at scale, lead teams, manage campaigns. Build your own micro-business on the platform.',
      income: '₹7K–₹15K+/mo'
    }
  ];

  return (
    <section className="income-ladder">
      <h2>YOUR PATH FROM FIRST TASK TO OWN BUSINESS</h2>
      <div className="ladder-container">
        {stages.map((stage, index) => (
          <div key={index} className="ladder-stage">
            <span className="stage-label">{stage.stage}</span>
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>
            <div className="income-badge">{stage.income}</div>
          </div>
        ))}
      </div>
      <div className="ladder-stats">
        <p><strong>AVERAGE ACTIVE USER:</strong> ₹4,100/MO · <strong>TOP 5%:</strong> ₹18,000+/MO</p>
      </div>
    </section>
  );
}

export default IncomeLadder;
