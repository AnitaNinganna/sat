import React from 'react';

const FeatureCard = ({ icon, title, description, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 border-blue-200',
    green: 'bg-green-100 text-green-600 border-green-200',
    purple: 'bg-purple-100 text-purple-600 border-purple-200',
    red: 'bg-red-100 text-red-600 border-red-200'
  };

  const accentColors = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    purple: 'bg-purple-600',
    red: 'bg-red-600'
  };

  return (
    <div className="h-full p-8 border border-gray-200 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:border-blue-300 bg-white group overflow-hidden">
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="relative z-10">
        {/* Icon Container */}
        <div className={`w-16 h-16 rounded-lg flex items-center justify-center mb-6 text-3xl ${colorClasses[color]} border-2 shadow-md group-hover:shadow-lg transition-all duration-300 transform group-hover:scale-110`}>
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed text-sm">
          {description}
        </p>

        {/* Optional accent line */}
        <div className={`w-12 h-1 rounded-full mt-6 transition-all duration-300 ${accentColors[color]} group-hover:w-full`}></div>
      </div>
    </div>
  );
};

export default FeatureCard;
