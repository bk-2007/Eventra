import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { GraduationCap, LogIn } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const from = location.state?.from || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await API.post('/api/auth/login', { email, password });
      const { token, user } = response.data;

      login(token, user);

      // Redirect depending on role
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(from === '/' ? '/student/registrations' : from);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative z-10">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-4">
        <Link to="/" className="inline-flex items-center space-x-2.5 text-white hover:opacity-90 transition-opacity">
          <GraduationCap className="h-10 w-10 text-white" />
          <span className="font-display font-bold text-2xl tracking-tight">Eventra</span>
        </Link>
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">Log In to Your Account</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white/5 border border-white/10 rounded-2xl py-8 px-4 backdrop-blur-md sm:px-10 shadow-2xl">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-maroon/20 border border-maroon text-white text-sm font-semibold rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-white/80 font-sans">
                Email Address
              </label>
              <div className="mt-1.5">
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                  placeholder="name@college.edu"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center">
                <label htmlFor="login-password" className="block text-sm font-medium text-white/80 font-sans">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs font-semibold text-[#e8702a] hover:text-[#d2611f] hover:underline font-sans transition-all">
                  Forgot Password?
                </Link>
              </div>
              <div className="mt-1.5">
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2.5 px-4 bg-maroon hover:bg-[#9a0000] text-white font-bold rounded-xl shadow-lg hover:shadow-maroon/20 hover:scale-[1.01] transition-all disabled:opacity-50 space-x-2 cursor-pointer"
              >
                <LogIn className="h-5 w-5" />
                <span>{loading ? 'Logging In...' : 'Log In'}</span>
              </button>
            </div>
          </form>

          <div className="mt-6 border-t border-white/10 pt-4 text-center">
            <p className="text-sm text-white/70 font-sans">
              New user?{' '}
              <Link to="/signup" className="font-semibold text-[#e8702a] hover:text-[#d2611f] hover:underline transition-all">
                Register a Student Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
