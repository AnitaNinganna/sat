import React from 'react';
import FeatureCard from './FeatureCard';

const Features = () => {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Experience blazing-fast performance with optimized code and minimal dependencies. Our components are built for speed.',
      color: 'blue'
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Crafted with attention to detail. Every component follows modern design principles and best practices.',
      color: 'purple'
    },
    {
      icon: '📱',
      title: 'Fully Responsive',
      description: 'Looks perfect on any device. Mobile-first approach ensures your landing page shines everywhere.',
      color: 'green'
    },
    {
      icon: '🔧',
      title: 'Highly Customizable',
      description: 'Easy to customize and extend. Tailwind CSS integration allows unlimited styling possibilities.',
      color: 'red'
    },
    {
      icon: '🚀',
      title: 'Easy Integration',
      description: 'Simple to integrate into your existing projects. Copy, paste, and customize components instantly.',
      color: 'blue'
    },
    {
      icon: '✨',
      title: 'Modern Stack',
      description: 'Built with React and Vite. Uses the latest technologies and follows industry best practices.',
      color: 'purple'
    },
  ];

  return (
    <section className="py-40 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20 -top-10 -left-10"></div>
        <div className="absolute w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20 -bottom-10 -right-10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-blue-100/80 text-blue-700 text-sm font-bold uppercase tracking-widest backdrop-blur-sm">
              ✓ Our Features
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            We provide everything you need to build beautiful, modern landing pages that convert visitors into customers with powerful features and tools.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="transform transition-all duration-300 hover:scale-105"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0
              }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-24 pt-20 border-t-2 border-gray-200 text-center">
          <p className="text-lg text-gray-600 mb-6 font-medium">
            Ready to build something amazing?
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-3 text-blue-600 hover:text-blue-700 font-bold text-lg transition-all group hover:gap-4"
          >
            <span>Explore All Components</span>
            <span className="group-hover:translate-x-2 transition-transform text-2xl">→</span>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Features;
