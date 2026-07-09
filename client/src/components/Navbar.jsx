import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, GraduationCap, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const isHome = location.pathname === '/';

  const linkClass = (path) => {
    return `px-3 py-2 rounded-md text-sm font-medium transition-all ${
      isActive(path)
        ? 'text-white border-b-2 border-white'
        : 'text-white/70 hover:text-white hover:border-b-2 hover:border-white/50'
    }`;
  };

  const mobileLinkClass = (path) => {
    return `block px-3 py-2 rounded-md text-base font-medium transition-all ${
      isActive(path)
        ? 'text-white bg-white/10'
        : 'text-white/70 hover:text-white hover:bg-white/5'
    }`;
  };

  return (
    <nav className={isHome 
      ? "absolute top-0 left-0 right-0 z-50 bg-[#030303]/30 border-b border-white/10 backdrop-blur-md transition-all duration-300"
      : "sticky top-0 z-50 bg-[#0d0d12]/90 border-b border-white/10 backdrop-blur-md transition-all duration-300"
    }>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center font-sans">
            <Link to="/" className="flex items-center space-x-2.5">
              <GraduationCap className="h-8 w-8 text-white" />
              <span className="font-display font-bold text-xl tracking-tight text-white">Eventra</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4 font-sans">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/events/technical" className={linkClass('/events/technical')}>Technical</Link>
            <Link to="/events/non-technical" className={linkClass('/events/non-technical')}>Non-Technical</Link>
            <Link to="/about" className={linkClass('/about')}>About</Link>
            <Link to="/contact" className={linkClass('/contact')}>Contact</Link>

            {/* Role based links */}
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <>
                    <Link to="/admin" className={linkClass('/admin')}>Dashboard</Link>
                    <Link to="/admin/events" className={linkClass('/admin/events')}>Manage Events</Link>
                    <Link to="/admin/students" className={linkClass('/admin/students')}>Students</Link>
                    <Link to="/admin/certificates" className={linkClass('/admin/certificates')}>Certificates</Link>
                    <Link to="/admin/integrations" className={linkClass('/admin/integrations')}>Integrations</Link>
                  </>
                ) : (
                  <>
                    <Link to="/student/registrations" className={linkClass('/student/registrations')}>My Registrations</Link>
                    <Link to="/student/certificates" className={linkClass('/student/certificates')}>My Certificates</Link>
                    <Link to="/student/profile" className={linkClass('/student/profile')}>Profile</Link>
                  </>
                )}
                
                <div className="flex items-center pl-2 border-l ml-2 border-white/10 space-x-3.5">
                  <div className="flex items-center text-sm font-medium text-white">
                    <UserIcon className="h-4 w-4 mr-1 text-white/80" />
                    <span>{user.name.split(' ')[0]}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-1 rounded-md text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-2 pl-2 border-l ml-2 border-white/10">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-md text-sm font-medium text-white hover:text-white/80 transition-all"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 text-sm font-semibold rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition-all cursor-pointer"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10 focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/95">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 font-sans">
            <Link to="/" onClick={() => setIsOpen(false)} className={mobileLinkClass('/')}>Home</Link>
            <Link to="/events/technical" onClick={() => setIsOpen(false)} className={mobileLinkClass('/events/technical')}>Technical</Link>
            <Link to="/events/non-technical" onClick={() => setIsOpen(false)} className={mobileLinkClass('/events/non-technical')}>Non-Technical</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className={mobileLinkClass('/about')}>About</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className={mobileLinkClass('/contact')}>Contact</Link>

            {user ? (
              <>
                {user.role === 'admin' ? (
                  <>
                    <Link to="/admin" onClick={() => setIsOpen(false)} className={mobileLinkClass('/admin')}>Dashboard</Link>
                    <Link to="/admin/events" onClick={() => setIsOpen(false)} className={mobileLinkClass('/admin/events')}>Manage Events</Link>
                    <Link to="/admin/students" onClick={() => setIsOpen(false)} className={mobileLinkClass('/admin/students')}>Students</Link>
                    <Link to="/admin/certificates" onClick={() => setIsOpen(false)} className={mobileLinkClass('/admin/certificates')}>Certificates</Link>
                    <Link to="/admin/integrations" onClick={() => setIsOpen(false)} className={mobileLinkClass('/admin/integrations')}>Integrations</Link>
                  </>
                ) : (
                  <>
                    <Link to="/student/registrations" onClick={() => setIsOpen(false)} className={mobileLinkClass('/student/registrations')}>My Registrations</Link>
                    <Link to="/student/certificates" onClick={() => setIsOpen(false)} className={mobileLinkClass('/student/certificates')}>My Certificates</Link>
                    <Link to="/student/profile" onClick={() => setIsOpen(false)} className={mobileLinkClass('/student/profile')}>Profile</Link>
                  </>
                )}
                <div className="border-t border-white/10 pt-2 mt-2">
                  <div className="flex items-center justify-between px-3 py-2">
                    <div className="flex items-center text-sm font-medium text-white">
                      <UserIcon className="h-4 w-4 mr-2 text-white/80" />
                      <span>{user.name}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-1 px-3 py-1 bg-maroon text-white text-xs font-semibold rounded-lg hover:bg-[#9a0000] cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 border-t border-white/10 pt-4 pb-2 px-3">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-2 border border-white/20 rounded-xl text-sm font-medium text-white hover:bg-white/5"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-2 bg-white text-gray-900 rounded-xl text-sm font-semibold hover:bg-gray-100"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
