import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { GraduationCap, UserPlus } from 'lucide-react';

const Signup = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    rollNumber: '',
    branch: '',
    year: '1st Year',
    role: 'student',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Field validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (!formData.rollNumber || !formData.branch) {
      setError('Students must enter Roll Number and Branch');
      setLoading(false);
      return;
    }

    try {
      const response = await API.post('/api/auth/register', formData);
      const { token, user } = response.data;
      login(token, user);

      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/student/registrations');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Email might already be taken.');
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
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">Create an Account</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white/5 border border-white/10 rounded-2xl py-8 px-4 backdrop-blur-md sm:px-10 shadow-2xl">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-maroon/20 border border-maroon text-white text-sm font-semibold rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="signup-name" className="block text-sm font-medium text-white/80 font-sans">
                Full Name <span className="text-maroon">*</span>
              </label>
              <input
                id="signup-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                placeholder="Varun Sharma"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-white/80 font-sans">
                Email Address <span className="text-maroon">*</span>
              </label>
              <input
                id="signup-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                placeholder="name@college.edu"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium text-white/80 font-sans">
                Password <span className="text-maroon">*</span>
              </label>
              <input
                id="signup-password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                placeholder="••••••••"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="signup-roll" className="block text-sm font-medium text-white/80 font-sans">
                  Roll Number <span className="text-maroon">*</span>
                </label>
                <input
                  id="signup-roll"
                  name="rollNumber"
                  type="text"
                  required
                  placeholder="e.g. CS101"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                />
              </div>
              <div>
                <label htmlFor="signup-branch" className="block text-sm font-medium text-white/80 font-sans">
                  Branch <span className="text-maroon">*</span>
                </label>
                <input
                  id="signup-branch"
                  name="branch"
                  type="text"
                  required
                  placeholder="e.g. CSE"
                  value={formData.branch}
                  onChange={handleChange}
                  className="mt-1.5 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                />
              </div>
            </div>

            <div>
              <label htmlFor="signup-year" className="block text-sm font-medium text-white/80 font-sans">
                Year of Study
              </label>
              <select
                id="signup-year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="mt-1.5 w-full bg-[#0f0f12] border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-maroon transition-all text-sm font-sans"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2.5 px-4 bg-maroon hover:bg-[#9a0000] text-white font-bold rounded-xl shadow-lg hover:shadow-maroon/20 hover:scale-[1.01] transition-all disabled:opacity-50 space-x-2 cursor-pointer"
              >
                <UserPlus className="h-5 w-5" />
                <span>{loading ? 'Creating Account...' : 'Sign Up'}</span>
              </button>
            </div>
          </form>

          <div className="mt-6 border-t border-white/10 pt-4 text-center">
            <p className="text-sm text-white/70 font-sans">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-[#e8702a] hover:text-[#d2611f] hover:underline transition-all">
                Log In Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
