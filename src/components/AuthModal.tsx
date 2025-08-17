import React, { useState } from 'react';
import { X, Eye, EyeOff, User, Lock, Mail, AlertCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { signUp, signIn, resetPassword } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const resetForm = () => {
    setFormData({
      email: '',
      password: '',
      name: '',
      confirmPassword: ''
    });
    setErrors({});
    setSuccessMessage('');
    setShowPassword(false);
  };

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (mode !== 'reset') {
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }

      if (mode === 'signup') {
        if (!formData.name.trim()) {
          newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
          newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.confirmPassword) {
          newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});
    setSuccessMessage('');

    try {
      if (mode === 'signup') {
        await signUp(formData.email, formData.password, formData.name);
        setSuccessMessage('Account created successfully! Please check your email to verify your account.');
        setTimeout(() => {
          onClose();
          onSuccess?.();
        }, 2000);
      } else if (mode === 'signin') {
        await signIn(formData.email, formData.password);
        onClose();
        onSuccess?.();
      } else if (mode === 'reset') {
        await resetPassword(formData.email);
        setSuccessMessage('Password reset email sent! Please check your inbox.');
        setTimeout(() => {
          setMode('signin');
          setSuccessMessage('');
        }, 3000);
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      setErrors({ 
        general: error.message || 'An error occurred. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const switchMode = (newMode: 'signin' | 'signup' | 'reset') => {
    setMode(newMode);
    resetForm();
  };

  const getTitle = () => {
    switch (mode) {
      case 'signup': return 'Create Account';
      case 'reset': return 'Reset Password';
      default: return 'Sign In';
    }
  };

  const getSubtitle = () => {
    switch (mode) {
      case 'signup': return 'Join Zupne Cuts to manage your appointments';
      case 'reset': return 'Enter your email to receive a password reset link';
      default: return 'Welcome back! Sign in to your account';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-zinc-900 border-2 border-zinc-800 rounded-none max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-8 border-b border-zinc-800">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase">{getTitle()}</h2>
            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-amber-400 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-zinc-400 mt-3 font-light tracking-wide">{getSubtitle()}</p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Success Message */}
            {successMessage && (
              <div className="bg-amber-400/10 border border-amber-400 rounded-none p-4">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 text-amber-400 mr-2" />
                  <p className="text-amber-400 text-sm font-light">{successMessage}</p>
                </div>
              </div>
            )}

            {/* General Error */}
            {errors.general && (
              <div className="bg-red-500/10 border border-red-500 rounded-none p-4">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
                  <p className="text-red-400 text-sm font-light">{errors.general}</p>
                </div>
              </div>
            )}

            {/* Name Field (Sign Up Only) */}
            {mode === 'signup' && (
              <div>
                <label htmlFor="name" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`w-full pl-12 pr-4 py-4 bg-zinc-800 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500 ${
                      errors.name ? 'border-red-500' : 'border-zinc-700'
                    }`}
                    placeholder="Enter your full name"
                    disabled={isLoading}
                  />
                </div>
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1 font-light">{errors.name}</p>
                )}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full pl-12 pr-4 py-4 bg-zinc-800 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500 ${
                    errors.email ? 'border-red-500' : 'border-zinc-700'
                  }`}
                  placeholder="Enter your email address"
                  disabled={isLoading}
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-sm mt-1 font-light">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            {mode !== 'reset' && (
              <div>
                <label htmlFor="password" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className={`w-full pl-12 pr-12 py-4 bg-zinc-800 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500 ${
                      errors.password ? 'border-red-500' : 'border-zinc-700'
                    }`}
                    placeholder="Enter your password"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-zinc-500 hover:text-amber-400 transition-colors"
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-400 text-sm mt-1 font-light">{errors.password}</p>
                )}
              </div>
            )}

            {/* Confirm Password Field (Sign Up Only) */}
            {mode === 'signup' && (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-black text-amber-400 mb-2 tracking-wider uppercase">
                  Confirm Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className={`w-full pl-12 pr-4 py-4 bg-zinc-800 border-2 rounded-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-colors font-light text-white placeholder-zinc-500 ${
                      errors.confirmPassword ? 'border-red-500' : 'border-zinc-700'
                    }`}
                    placeholder="Confirm your password"
                    disabled={isLoading}
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-400 text-sm mt-1 font-light">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 py-4 px-6 rounded-none font-black tracking-wider uppercase hover:from-amber-300 hover:to-amber-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-zinc-950 mr-2"></div>
                  {mode === 'signup' ? 'Creating Account...' : mode === 'reset' ? 'Sending Email...' : 'Signing In...'}
                </div>
              ) : (
                mode === 'signup' ? 'Create Account' : mode === 'reset' ? 'Send Reset Email' : 'Sign In'
              )}
            </button>
          </form>

          {/* Mode Switching */}
          <div className="mt-8 text-center space-y-3">
            {mode === 'signin' && (
              <>
                <p className="text-zinc-400 font-light">
                  Don't have an account?
                  <button
                    onClick={() => switchMode('signup')}
                    className="ml-2 text-amber-400 hover:text-amber-300 font-medium transition-colors tracking-wide uppercase text-sm"
                    disabled={isLoading}
                  >
                    Sign Up
                  </button>
                </p>
                <p className="text-zinc-400 font-light">
                  Forgot your password?
                  <button
                    onClick={() => switchMode('reset')}
                    className="ml-2 text-amber-400 hover:text-amber-300 font-medium transition-colors tracking-wide uppercase text-sm"
                    disabled={isLoading}
                  >
                    Reset Password
                  </button>
                </p>
              </>
            )}
            
            {mode === 'signup' && (
              <p className="text-zinc-400 font-light">
                Already have an account?
                <button
                  onClick={() => switchMode('signin')}
                  className="ml-2 text-amber-400 hover:text-amber-300 font-medium transition-colors tracking-wide uppercase text-sm"
                  disabled={isLoading}
                >
                  Sign In
                </button>
              </p>
            )}

            {mode === 'reset' && (
              <p className="text-zinc-400 font-light">
                Remember your password?
                <button
                  onClick={() => switchMode('signin')}
                  className="ml-2 text-amber-400 hover:text-amber-300 font-medium transition-colors tracking-wide uppercase text-sm"
                  disabled={isLoading}
                >
                  Sign In
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;