import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-40 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute w-96 h-96 bg-white/5 rounded-full -top-20 -left-20 blur-3xl"></div>
      <div className="absolute w-96 h-96 bg-white/5 rounded-full -bottom-20 -right-20 blur-3xl"></div>
      <div className="absolute w-80 h-80 bg-white/5 rounded-full top-1/2 left-1/3 blur-3xl"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="inline-block mb-8">
          <span className="px-6 py-3 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-white text-sm font-bold uppercase tracking-widest hover:bg-white/20 transition-all duration-300">
            🎯 Limited Time Offer
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-10 leading-tight">
          Ready to Get Started?
        </h2>

        {/* Description */}
        <p className="text-xl md:text-2xl text-blue-100 mb-16 max-w-3xl mx-auto leading-relaxed font-light">
          Join thousands of satisfied users who have already transformed their online presence. Start building your perfect landing page today with zero commitment.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/signup')}
            className="hover:shadow-2xl text-lg font-bold"
          >
            Sign Up Free
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.open('mailto:hello@landinghub.com')}
            className="border-white text-white hover:bg-white/10 hover:border-white text-lg font-bold"
          >
            Contact Sales
          </Button>
        </div>

        {/* Trust badges */}
        <div className="flex flex-col sm:flex-row justify-center gap-8 text-base text-blue-100 pt-8 border-t border-white/20">
          <div className="flex items-center gap-3 hover:text-white transition-colors group">
            <span className="text-2xl group-hover:scale-110 transition-transform">✓</span>
            <span className="font-semibold">No credit card required</span>
          </div>
          <div className="flex items-center gap-3 hover:text-white transition-colors group">
            <span className="text-2xl group-hover:scale-110 transition-transform">✓</span>
            <span className="font-semibold">14-day free trial</span>
          </div>
          <div className="flex items-center gap-3 hover:text-white transition-colors group">
            <span className="text-2xl group-hover:scale-110 transition-transform">✓</span>
            <span className="font-semibold">24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
