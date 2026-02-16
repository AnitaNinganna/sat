import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-16 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="text-xl font-bold text-white flex items-center gap-2 mb-4 hover:text-blue-400 transition-colors">
              <span className="text-3xl">🚀</span>
              LandingHub
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Build beautiful, responsive landing pages with our modern component library.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-6">Product</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#docs" className="text-gray-400 hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#changelog" className="text-gray-400 hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About</a></li>
              <li><a href="#blog" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#careers" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#cookies" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#disclaimer" className="text-gray-400 hover:text-white transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mb-8"></div>

        {/* Bottom footer */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} LandingHub. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex gap-6">
            <a href="#twitter" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
              <span className="text-lg">𝕏</span>
            </a>
            <a href="#github" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
              <span className="text-lg">⚙️</span>
            </a>
            <a href="#linkedin" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
              <span className="text-lg">💼</span>
            </a>
            <a href="#facebook" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform duration-200">
              <span className="text-lg">📱</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
