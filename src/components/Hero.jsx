import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center relative overflow-hidden pt-32 pb-32">
      {/* Animated background elements */}
      <div className="absolute w-96 h-96 bg-blue-500/15 rounded-full -top-20 -right-20 blur-3xl animate-pulse" style={{animationDuration: '4s'}}></div>
      <div className="absolute w-80 h-80 bg-purple-500/15 rounded-full bottom-32 -left-20 blur-3xl animate-pulse" style={{animationDuration: '5s'}}></div>
      <div className="absolute w-72 h-72 bg-pink-500/10 rounded-full top-1/2 right-1/4 blur-3xl animate-pulse" style={{animationDuration: '6s'}}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side */}
          <div className="text-white space-y-10">
            {/* Badge with animation */}
            <div className="inline-block">
              <span className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/50 text-blue-200 text-sm font-semibold inline-flex items-center gap-2 backdrop-blur-sm hover:border-blue-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
                <span className="animate-pulse">✨</span>
                Welcome to Modern Design
              </span>
            </div>

            {/* Main heading */}
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl lg:text-7xl font-black leading-tight tracking-tight">
                Build Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient">Dream Product</span>
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl font-light">
              Create stunning, responsive landing pages that captivate your audience and drive conversions with our modern component library and intuitive tools.
            </p>

            {/* Features list */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors cursor-pointer group">
                <span className="w-2 h-2 bg-blue-400 rounded-full group-hover:scale-150 transition-transform"></span>
                <span>Responsive Design Included</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors cursor-pointer group">
                <span className="w-2 h-2 bg-purple-400 rounded-full group-hover:scale-150 transition-transform"></span>
                <span>Pre-built Components</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors cursor-pointer group">
                <span className="w-2 h-2 bg-pink-400 rounded-full group-hover:scale-150 transition-transform"></span>
                <span>Zero Configuration Required</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/signup')}
                className="group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get Started <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              >
                <span className="flex items-center justify-center gap-2">
                  Explore Features <span>↓</span>
                </span>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-white/10">
              <div className="group">
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 group-hover:from-blue-300 group-hover:to-blue-400 transition-all">10K+</p>
                <p className="text-gray-400 text-sm mt-2">Happy Users</p>
              </div>
              <div className="group">
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-500 group-hover:from-purple-300 group-hover:to-purple-400 transition-all">500+</p>
                <p className="text-gray-400 text-sm mt-2">Components</p>
              </div>
              <div className="group">
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-500 group-hover:from-pink-300 group-hover:to-pink-400 transition-all">98%</p>
                <p className="text-gray-400 text-sm mt-2">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right side - Visual element */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-96 h-96">
              {/* Outer glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl opacity-10 blur-3xl animate-pulse"></div>
              
              {/* Main card with depth */}
              <div className="relative bg-gradient-to-br from-blue-500/20 to-purple-600/20 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl transform hover:scale-105 hover:shadow-3xl transition-all duration-500 hover:border-white/40">
                {/* Card shine effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>

                <div className="space-y-6 relative z-10">
                  {/* Icon placeholder */}
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-2xl shadow-lg transform hover:scale-110 transition-transform"></div>
                  
                  {/* Text placeholders */}
                  <div className="space-y-4">
                    <div className="h-4 bg-gradient-to-r from-white/20 to-white/10 rounded-lg w-3/4"></div>
                    <div className="h-4 bg-gradient-to-r from-white/20 to-white/10 rounded-lg w-1/2"></div>
                  </div>
                  
                  {/* Progress indicator */}
                  <div className="pt-4">
                    <div className="h-1 bg-white/10 rounded-full w-full mb-3 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full w-2/3 animate-pulse" style={{animationDuration: '3s'}}></div>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full w-5/6"></div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-yellow-400/20 rounded-3xl blur-2xl animate-bounce" style={{animationDuration: '4s'}}></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-pink-400/20 rounded-3xl blur-2xl animate-bounce" style={{animationDuration: '5s'}}></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
