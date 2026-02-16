import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from './Button';

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      alert(`Welcome ${formData.fullName}! 🎉\n\nYour account has been created successfully.`);
      navigate('/signin');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center py-12 px-4">
      {/* Background decoration */}
      <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full -top-20 -right-20 blur-3xl"></div>
      <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full bottom-20 left-10 blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md">
        {/* Back to home link */}
        <Link to="/" className="inline-flex items-center gap-2 text-blue-300 hover:text-blue-200 mb-10 transition-all duration-300 group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Back to Home
        </Link>

        {/* Sign Up Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-10 hover:border-white/40 transition-all duration-300">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-white mb-3">Create Account</h1>
            <p className="text-gray-300 text-lg">Join thousands of happy users today</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name Input */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-bold text-gray-200 mb-3 uppercase tracking-wide">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full px-5 py-4 rounded-lg bg-white/10 border ${errors.fullName ? 'border-red-500' : 'border-white/20'} text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-200 outline-none font-medium`}
              />
              {errors.fullName && <p className="text-red-400 text-sm mt-2 font-semibold">{errors.fullName}</p>}
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-200 mb-3 uppercase tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full px-5 py-4 rounded-lg bg-white/10 border ${errors.email ? 'border-red-500' : 'border-white/20'} text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-200 outline-none font-medium`}
              />
              {errors.email && <p className="text-red-400 text-sm mt-2 font-semibold">{errors.email}</p>}
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-200 mb-3 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full px-5 py-4 rounded-lg bg-white/10 border ${errors.password ? 'border-red-500' : 'border-white/20'} text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-200 outline-none font-medium`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-sm mt-2 font-semibold">{errors.password}</p>}
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-200 mb-3 uppercase tracking-wide">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full px-5 py-4 rounded-lg bg-white/10 border ${errors.confirmPassword ? 'border-red-500' : 'border-white/20'} text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-200 outline-none font-medium`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
                >
                  {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-red-400 text-sm mt-2 font-semibold">{errors.confirmPassword}</p>}
            </div>

            {/* Terms Agreement */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="w-5 h-5 rounded border-gray-500 accent-blue-600 mt-1 cursor-pointer"
              />
              <span className="text-sm text-gray-300 group-hover:text-white transition-colors font-medium">
                I agree to the{' '}
                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors font-bold">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors font-bold">
                  Privacy Policy
                </a>
              </span>
            </label>
            {errors.agreeToTerms && <p className="text-red-400 text-sm font-semibold">{errors.agreeToTerms}</p>}

            {/* Sign Up Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full font-bold text-lg"
            >
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="text-gray-400 text-sm font-semibold">or</span>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

          {/* Social Sign Up */}
          <div className="grid grid-cols-2 gap-4">
            <button type="button" className="px-4 py-4 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-200 flex items-center justify-center gap-2 font-bold">
              <span>🔵</span>
              <span >Google</span>
            </button>
            <button type="button" className="px-4 py-4 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-200 flex items-center justify-center gap-2 font-bold">
              <span>🔵</span>
              <span>GitHub</span>
            </button>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-gray-300 mt-10 text-lg">
            Already have an account?{' '}
            <Link to="/signin" className="text-blue-400 hover:text-blue-300 font-bold transition-colors">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
