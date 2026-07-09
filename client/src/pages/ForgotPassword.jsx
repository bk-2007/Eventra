import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { GraduationCap, Mail, Lock, Key, ArrowLeft, CheckCircle } from 'lucide-react';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Enter email, 2: Enter OTP & New Password, 3: Success
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await API.post('/api/auth/forgot-password', { email });
      setMessage(response.data.message || 'OTP sent successfully!');
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please check the email.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!otp || !newPassword || !confirmPassword) {
      setError('All fields are required.');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await API.post('/api/auth/reset-password', {
        email,
        otp,
        newPassword,
      });
      setMessage(response.data.message || 'Password reset successfully!');
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password. Please verify the OTP.');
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
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">
          {step === 1 && 'Reset Your Password'}
          {step === 2 && 'Verify OTP & Reset'}
          {step === 3 && 'Password Changed!'}
        </h2>
        <p className="text-sm text-white/70 font-sans">
          {step === 1 && "Enter your email address and we'll send you an OTP to reset your password."}
          {step === 2 && `We sent a 6-digit verification code to ${email}.`}
          {step === 3 && 'Your password has been successfully updated.'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white/5 border border-white/10 rounded-2xl py-8 px-4 backdrop-blur-md sm:px-10 shadow-2xl">
          {error && (
            <div className="mb-4 p-3 bg-maroon/20 border border-maroon text-white text-sm font-semibold rounded-xl animate-fadeIn">
              {error}
            </div>
          )}

          {message && step !== 3 && (
            <div className="mb-4 p-3 bg-green-900/20 border border-green-500 text-white text-sm font-semibold rounded-xl animate-fadeIn">
              {message}
            </div>
          )}

          {step === 1 && (
            <form className="space-y-6" onSubmit={handleSendOtp}>
              <div>
                <label htmlFor="reset-email" className="block text-sm font-medium text-white/80 font-sans">
                  Email Address
                </label>
                <div className="mt-1.5 relative rounded-md shadow-sm">
                  <input
                    id="reset-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@college.edu"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-2.5 px-4 bg-maroon hover:bg-[#9a0000] text-white font-bold rounded-xl shadow-lg hover:shadow-maroon/20 hover:scale-[1.01] transition-all disabled:opacity-50 space-x-2 cursor-pointer"
                >
                  <Mail className="h-5 w-5" />
                  <span>{loading ? 'Sending OTP...' : 'Send OTP'}</span>
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form className="space-y-6" onSubmit={handleResetPassword}>
              <div>
                <label htmlFor="reset-otp" className="block text-sm font-medium text-white/80 font-sans">
                  Verification Code (OTP)
                </label>
                <div className="mt-1.5">
                  <input
                    id="reset-otp"
                    name="otp"
                    type="text"
                    pattern="[0-9]{6}"
                    maxLength="6"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="000000"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-center tracking-[0.25em] font-mono text-xl"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="new-password" className="block text-sm font-medium text-white/80 font-sans">
                  New Password
                </label>
                <div className="mt-1.5">
                  <input
                    id="new-password"
                    name="newPassword"
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-white/80 font-sans">
                  Confirm New Password
                </label>
                <div className="mt-1.5">
                  <input
                    id="confirm-password"
                    name="confirmPassword"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat new password"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-2.5 px-4 bg-maroon hover:bg-[#9a0000] text-white font-bold rounded-xl shadow-lg hover:shadow-maroon/20 hover:scale-[1.01] transition-all disabled:opacity-50 space-x-2 cursor-pointer"
                >
                  <Lock className="h-5 w-5" />
                  <span>{loading ? 'Resetting Password...' : 'Reset Password'}</span>
                </button>
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center space-x-1.5 text-xs text-[#e8702a] hover:text-[#d2611f] hover:underline font-semibold cursor-pointer transition-all"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Email Request</span>
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center space-y-6 py-4">
              <div className="flex justify-center">
                <CheckCircle className="h-16 w-16 text-green-500 animate-pulse" />
              </div>
              <p className="text-sm font-medium text-white/90">
                Your password has been successfully reset! You can now log in with your new password.
              </p>
              <div>
                <button
                  onClick={() => navigate('/login')}
                  className="w-full flex justify-center py-2.5 px-4 bg-maroon hover:bg-[#9a0000] text-white font-bold rounded-xl transition-all cursor-pointer"
                >
                  Go to Login
                </button>
              </div>
            </div>
          )}

          {step !== 3 && (
            <div className="mt-6 border-t border-white/10 pt-4 text-center">
              <p className="text-sm text-white/70 font-sans">
                Remember your password?{' '}
                <Link to="/login" className="font-semibold text-[#e8702a] hover:text-[#d2611f] hover:underline transition-all">
                  Log In Here
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
