import React from 'react';
import '../App.css';
import Hero from '../components/Hero';
import BrandWall from '../components/BrandWall';
import HowItWorks from '../components/HowItWorks';
import IncomeLadder from '../components/IncomeLadder';
import Testimonials from '../components/Testimonials';
import FeatureShowcase from '../components/FeatureShowcase';
import CTA from '../components/CTA';

function Home() {
  return (
    <div className="home">
      <Hero />
      <BrandWall />
      <HowItWorks />
      <IncomeLadder />
      <Testimonials />
      <FeatureShowcase />
      <CTA />
    </div>
  );
}

export default Home;
