import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigationStore } from '../store/navigationStore';
import api from '../api';

const LoginForm = React.memo(() => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigationStore((state) => state.navigate);
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.user);
      navigate('home');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center md:items-start px-4 py-12">
      <div className="w-full max-w-md bg-white p-8 sm:p-12 rounded-2xl shadow-lg border border-gray-100">
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-base text-gray-600">
            Sign in to continue your culinary journey.
          </p>
        </div>
        
        {error && (
          <div className="mb-6 p-3 bg-red-50 text-red-600 rounded-lg text-sm text-center font-medium">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-900" htmlFor="email">
              Email Address
            </label>
            <div className="relative">
              <span 
                className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: emailFocused ? '#ea580c' : '#4b5563' }}
              >
                mail
              </span>
              <input
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-base text-gray-900"
                id="email"
                placeholder="name@example.com"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-900" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <span 
                className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: passwordFocused ? '#ea580c' : '#4b5563' }}
              >
                lock
              </span>
              <input
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-base text-gray-900"
                id="password"
                placeholder="••••••••"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
              />
            </div>
          </div>

          {/* Options Row */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input className="w-5 h-5 rounded border-gray-300 text-orange-600 focus:ring-orange-600" type="checkbox" />
              <span className="text-sm font-semibold text-gray-600 group-hover:text-gray-900 transition-colors">
                Remember Me
              </span>
            </label>
            <a className="text-sm font-semibold text-orange-600 hover:text-orange-800 transition-colors" href="#">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            disabled={loading}
            className="w-full py-3 bg-orange-500 text-white text-sm font-semibold rounded-lg shadow-lg transition-all hover:bg-orange-600 duration-200 disabled:opacity-50"
            type="submit"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Sign Up Navigation */}
        <div className="mt-12 text-center">
          <p className="text-base text-gray-600">
            Don't have an account?{' '}
            <button 
              type="button" 
              onClick={() => navigate('register')} 
              className="text-sm font-bold text-orange-600 hover:underline decoration-2 underline-offset-4"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
});

export default LoginForm;
