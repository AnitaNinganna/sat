import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Features from './Features';
import CTA from './CTA';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="w-full">
      <Navbar />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
};

export default Home;
