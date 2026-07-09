import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { User, CheckCircle, Save } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [rollNumber, setRollNumber] = useState(user?.rollNumber || '');
  const [branch, setBranch] = useState(user?.branch || '');
  const [year, setYear] = useState(user?.year || '1st Year');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await API.put('/api/auth/profile', {
        name,
        ...(user.role === 'student' ? { rollNumber, branch, year } : {})
      });
      
      updateProfile(response.data.user);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="text-center py-10 font-display text-white animate-pulse">Please log in to view profile.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:px-6 bg-transparent min-h-screen relative z-10 font-sans">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-6">
        <div className="flex items-center space-x-3.5 border-b border-white/10 pb-4">
          <div className="p-3 bg-maroon/20 text-white rounded-full shadow-lg shadow-maroon/20">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold text-white tracking-tight">My Profile</h2>
            <p className="text-xs text-white/60">View and update your account details</p>
          </div>
        </div>

        {success && (
          <div className="p-4 bg-green-950/20 border border-green-500 text-white font-semibold rounded-xl flex items-center space-x-2.5 animate-fadeIn">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <span>{success}</span>
          </div>
        )}

        {error && (
          <div className="p-3 bg-maroon/20 border border-maroon text-white text-sm font-semibold rounded-xl animate-fadeIn">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="profile-email" className="block text-sm font-medium text-white/80">Email Address</label>
            <input
              id="profile-email"
              type="email"
              disabled
              value={user.email}
              className="mt-1.5 w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm text-white/50 cursor-not-allowed font-sans"
            />
            <p className="text-[10px] text-white/40 mt-1 font-mono">Email address cannot be changed.</p>
          </div>

          <div>
            <label htmlFor="profile-role" className="block text-sm font-medium text-white/80">Account Role</label>
            <input
              id="profile-role"
              type="text"
              disabled
              value={user.role === 'admin' ? 'Administrator' : 'Student'}
              className="mt-1.5 w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm text-white/50 cursor-not-allowed uppercase font-bold tracking-wider font-mono"
            />
          </div>

          <div>
            <label htmlFor="profile-name" className="block text-sm font-medium text-white/80">Full Name</label>
            <input
              id="profile-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
            />
          </div>

          {user.role === 'student' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="profile-roll" className="block text-sm font-medium text-white/80">Roll Number</label>
                  <input
                    id="profile-roll"
                    type="text"
                    required
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    className="mt-1.5 w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                  />
                </div>
                <div>
                  <label htmlFor="profile-branch" className="block text-sm font-medium text-white/80">Branch</label>
                  <input
                    id="profile-branch"
                    type="text"
                    required
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="mt-1.5 w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="profile-year" className="block text-sm font-medium text-white/80">Year of Study</label>
                <select
                  id="profile-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="mt-1.5 w-full bg-[#0f0f12] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-maroon transition-all text-sm font-sans"
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-white/10">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2.5 px-4 bg-maroon hover:bg-[#9a0000] text-white font-bold rounded-xl shadow-lg hover:shadow-maroon/20 hover:scale-[1.01] transition-all disabled:opacity-50 space-x-2 cursor-pointer"
            >
              <Save className="h-5 w-5" />
              <span>{loading ? 'Saving...' : 'Save Profile Details'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
