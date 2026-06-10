import React from 'react';
import '../styles/Testimonials.css';

function Testimonials() {
  const testimonials = [
    {
      name: 'SARTHAK',
      age: 'AGE 16',
      city: 'DELHI',
      quote: '100 rejection emails. Never quit. Now I work with the founders on Funngro\'s product.',
      earnings: '₹3,90,000+'
    },
    {
      name: 'ANSHIKA',
      age: 'AGE 20',
      city: 'MUMBAI',
      quote: 'Thought earning apps were fake. First instant withdrawal changed everything.',
      earnings: '₹2,25,000+'
    },
    {
      name: 'NAITIK MISHRA',
      age: 'AGE 16',
      city: 'HYDERABAD',
      quote: 'Took initiative. Got promoted. Growing step by step.',
      earnings: 'Leads 30'
    },
    {
      name: 'SOHAM',
      age: 'AGE 21',
      city: 'PUNE',
      quote: 'Showed up. Helped users. Now in the founders\' mentorship program.',
      earnings: 'Sept \'23 → today'
    }
  ];

  return (
    <section className="testimonials">
      <h2>PEOPLE YOU'LL WANT TO BECOME</h2>
      <p className="section-subtitle">See how youth across India are climbing the Income & Influence Ladder.</p>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <div className="testimonial-avatar">{testimonial.name.charAt(0)}</div>
            <h3>{testimonial.name}</h3>
            <p className="testimonial-meta">{testimonial.city} · {testimonial.age}</p>
            <p className="testimonial-quote">"{testimonial.quote}"</p>
            <p className="testimonial-earnings">{testimonial.earnings} total</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
