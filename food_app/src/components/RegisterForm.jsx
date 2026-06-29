import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigationStore } from '../store/navigationStore';
import api from '../api';

const RegisterForm = React.memo(() => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repassword, setRepassword] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigationStore((state) => state.navigate);
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (password !== repassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/register', { username, email, password });
      login(res.data.user);
      navigate('home');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gray-50 flex items-center justify-center min-h-[calc(100vh-72px)] py-12 px-6">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-10 transform transition-all duration-300">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-3">Join Us</h2>
          <p className="text-gray-500 font-medium">Create an account to start ordering.</p>
        </div>
        
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg text-sm font-semibold animate-pulse">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Username</label>
            <input 
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all outline-none font-medium"
              placeholder="johndoe" 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email</label>
            <input 
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all outline-none font-medium"
              placeholder="you@example.com" 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Password</label>
            <input 
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all outline-none font-medium"
              placeholder="••••••••" 
              type="password" 
              required
              minLength="6"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Confirm Password</label>
            <input 
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-5 py-4 focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all outline-none font-medium"
              placeholder="••••••••" 
              type="password" 
              required
              minLength="6"
              value={repassword}
              onChange={(e) => setRepassword(e.target.value)}
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-orange-600 text-white rounded-xl py-4 font-extrabold text-lg shadow-lg hover:shadow-orange-600/30 hover:bg-orange-700 active:scale-[0.98] transition-all disabled:opacity-50 mt-4"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-base text-gray-600">
            Already have an account?{' '}
            <button 
              type="button" 
              onClick={() => navigate('login')} 
              className="text-sm font-bold text-orange-600 hover:underline decoration-2 underline-offset-4"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </section>
  );
});

export default RegisterForm;
