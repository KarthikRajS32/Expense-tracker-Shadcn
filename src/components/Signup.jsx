import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { User, Mail, Lock, Eye, EyeOff, Loader2, Check, X, Shield, Zap, Star, Globe, ArrowRight, Sparkles } from 'lucide-react';

const Signup = ({ onSignup, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', terms: false });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);
  const [typingEffect, setTypingEffect] = useState('');

  const features = [
    { icon: Shield, title: 'Bank-Level Security', desc: 'Your data is encrypted with military-grade security' },
    { icon: Zap, title: 'Real-Time Analytics', desc: 'Get instant insights into your spending patterns' },
    { icon: Star, title: 'Smart Categories', desc: 'AI-powered expense categorization and predictions' },
    { icon: Globe, title: 'Multi-Currency', desc: 'Track expenses in 150+ currencies worldwide' }
  ];

  useEffect(() => {
    const text = 'Join 50,000+ users managing their finances smarter';
    let i = 0;
    const timer = setInterval(() => {
      setTypingEffect(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const getPasswordStrength = (password) => {
    let strength = 0;
    const checks = [
      password.length >= 8,
      /[A-Z]/.test(password),
      /[a-z]/.test(password),
      /[0-9]/.test(password),
      /[^A-Za-z0-9]/.test(password)
    ];
    strength = checks.filter(Boolean).length;
    return { score: strength, checks };
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email) newErrors.email = 'Email address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.terms) newErrors.terms = 'Please accept the terms and conditions';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step === 1) {
      if (formData.name && formData.email) {
        setStep(2);
      }
      return;
    }
    if (!validateForm()) return;
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    onSignup(formData.email, formData.name);
    setIsLoading(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const { score: passwordStrength, checks } = getPasswordStrength(formData.password);
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Excellent'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Left Panel - Features */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center p-12 text-white">
          <div className="max-w-lg">
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl flex items-center justify-center mr-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  ExpenseTracker Pro
                </h1>
              </div>
              <p className="text-xl text-purple-200 mb-2">{typingEffect}</p>
              <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded" />
            </div>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-purple-200" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
                    <p className="text-purple-200 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white font-medium">Trusted by professionals</span>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-purple-200 text-sm italic">
                "This app transformed how I manage my business expenses. The AI insights are incredible!"
              </p>
              <p className="text-purple-300 text-xs mt-2">- Sarah Chen, Entrepreneur</p>
            </div>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4">
          <Card className="w-full max-w-md backdrop-blur-xl bg-white/95 shadow-2xl border-0 animate-in slide-in-from-right-4 duration-700">
            <CardHeader className="text-center space-y-4 pb-6">
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <User className="w-10 h-10 text-white" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Create Your Account
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  Step {step} of 2 - {step === 1 ? 'Basic Information' : 'Security Setup'}
                </CardDescription>
                <Progress value={step * 50} className="mt-3" />
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                {step === 1 ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold flex items-center gap-2">
                        <User className="w-4 h-4 text-purple-600" />
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="h-12 border-2 focus:border-purple-500 transition-all duration-200"
                        required
                      />
                      {errors.name && <p className="text-sm text-red-500 animate-pulse">{errors.name}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold flex items-center gap-2">
                        <Mail className="w-4 h-4 text-purple-600" />
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className="h-12 border-2 focus:border-purple-500 transition-all duration-200"
                        required
                      />
                      {errors.email && <p className="text-sm text-red-500 animate-pulse">{errors.email}</p>}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-semibold flex items-center gap-2">
                        <Lock className="w-4 h-4 text-purple-600" />
                        Create Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Create a strong password"
                          className="h-12 pr-12 border-2 focus:border-purple-500 transition-all duration-200"
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-1 top-1 h-10 w-10"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      
                      {formData.password && (
                        <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Password Strength</span>
                            <span className={`text-sm font-bold ${passwordStrength >= 4 ? 'text-green-600' : passwordStrength >= 3 ? 'text-blue-600' : passwordStrength >= 2 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {strengthLabels[passwordStrength] || 'Very Weak'}
                            </span>
                          </div>
                          <Progress value={(passwordStrength / 5) * 100} className="h-2" />
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            {[
                              { check: checks[0], text: '8+ characters' },
                              { check: checks[1], text: 'Uppercase letter' },
                              { check: checks[2], text: 'Lowercase letter' },
                              { check: checks[3], text: 'Number' },
                              { check: checks[4], text: 'Special character' }
                            ].map((item, i) => (
                              <div key={i} className={`flex items-center gap-1 ${item.check ? 'text-green-600' : 'text-gray-400'}`}>
                                {item.check ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                                {item.text}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {errors.password && <p className="text-sm text-red-500 animate-pulse">{errors.password}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-semibold flex items-center gap-2">
                        <Shield className="w-4 h-4 text-purple-600" />
                        Confirm Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Confirm your password"
                          className={`h-12 pr-16 border-2 transition-all duration-200 ${
                            errors.confirmPassword ? 'border-red-500' : 
                            formData.confirmPassword && formData.password === formData.confirmPassword ? 'border-green-500' : 
                            'focus:border-purple-500'
                          }`}
                          required
                        />
                        <div className="absolute right-1 top-1 flex items-center gap-1">
                          {formData.confirmPassword && (
                            formData.password === formData.confirmPassword ? 
                              <Check className="h-4 w-4 text-green-500" /> : 
                              <X className="h-4 w-4 text-red-500" />
                          )}
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-10 w-10"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>
                      {errors.confirmPassword && <p className="text-sm text-red-500 animate-pulse">{errors.confirmPassword}</p>}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          id="terms"
                          name="terms"
                          checked={formData.terms}
                          onChange={handleChange}
                          className="mt-1 w-4 h-4 text-purple-600 border-2 border-gray-300 rounded focus:ring-purple-500"
                        />
                        <Label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                          I agree to the <span className="text-purple-600 font-semibold cursor-pointer hover:underline">Terms of Service</span> and <span className="text-purple-600 font-semibold cursor-pointer hover:underline">Privacy Policy</span>
                        </Label>
                      </div>
                      {errors.terms && <p className="text-sm text-red-500 animate-pulse">{errors.terms}</p>}
                    </div>
                  </>
                )}
                
                <div className="flex gap-3">
                  {step === 2 && (
                    <Button 
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="flex-1 h-12 border-2"
                    >
                      Back
                    </Button>
                  )}
                  <Button 
                    type="submit" 
                    className={`h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl ${step === 1 ? 'w-full' : 'flex-1'}`}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Creating Account...
                      </>
                    ) : step === 1 ? (
                      <>
                        Continue
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </div>
              </form>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-3 text-gray-500 font-medium">Already have an account?</span>
                </div>
              </div>
              
              <Button 
                variant="ghost" 
                onClick={onSwitchToLogin} 
                className="w-full h-12 text-purple-600 hover:text-purple-700 hover:bg-purple-50 font-semibold"
              >
                Sign in to your account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Signup;