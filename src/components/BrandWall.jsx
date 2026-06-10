import React from 'react';
import '../styles/BrandWall.css';

function BrandWall() {
  const brands = [
    'Paytm', 'ICICI', 'Kotak', 'Nielsen', 'Toluna', 'CarDekho',
    'Lifelong', 'Mopkket', 'Nivio', 'LXME', 'ShadowNinja'
  ];

  return (
    <section className="brand-wall">
      <h2>ON THE WALL RIGHT NOW</h2>
      <div className="brand-marquee">
        {brands.map((brand, index) => (
          <span key={index} className="brand-tag">{brand}</span>
        ))}
      </div>
      <p>AND MANY, MANY MORE</p>
    </section>
  );
}

export default BrandWall;
