import React from 'react';
import { Menu, X, LogOut, User, Briefcase } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-800 to-blue-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 font-bold text-xl hover:opacity-90 transition">
            <Briefcase size={28} className="text-blue-400" />
            <span>JobBoard</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {user ? (
              <>
                {user.role === 'seeker' ? (
                  <>
                    <Link to="/jobs" className="hover:text-blue-200 transition font-medium">Browse Jobs</Link>
                    <Link to="/dashboard" className="hover:text-blue-200 transition font-medium">My Applications</Link>
                  </>
                ) : (
                  <>
                    <Link to="/jobs/post-job" className="hover:text-blue-200 transition font-medium">Post Job</Link>
                    <Link to="/dashboard" className="hover:text-blue-200 transition font-medium">My Listings</Link>
                  </>
                )}
                <div className="flex items-center space-x-4 pl-6 border-l border-blue-700">
                  <User size={20} />
                  <span className="text-sm">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition font-medium"
                  >
                    <LogOut size={18} />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="hover:text-blue-200 transition font-medium">Login</Link>
                <Link to="/register" className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition font-medium">Register</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center p-2 hover:bg-blue-700 rounded-lg transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-blue-700 mt-4 space-y-3">
            {user ? (
              <>
                {user.role === 'seeker' ? (
                  <>
                    <Link to="/jobs" className="block hover:bg-blue-700 px-3 py-2 rounded-lg transition" onClick={() => setIsOpen(false)}>Browse Jobs</Link>
                    <Link to="/dashboard" className="block hover:bg-blue-700 px-3 py-2 rounded-lg transition" onClick={() => setIsOpen(false)}>My Applications</Link>
                  </>
                ) : (
                  <>
                    <Link to="/jobs/post-job" className="block hover:bg-blue-700 px-3 py-2 rounded-lg transition" onClick={() => setIsOpen(false)}>Post Job</Link>
                    <Link to="/dashboard" className="block hover:bg-blue-700 px-3 py-2 rounded-lg transition" onClick={() => setIsOpen(false)}>My Listings</Link>
                  </>
                )}
                <button
                  onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="w-full text-left flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition font-medium"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="space-y-2">
                <Link to="/login" className="block hover:bg-blue-700 px-3 py-2 rounded-lg transition" onClick={() => setIsOpen(false)}>Login</Link>
                <Link to="/register" className="block bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded-lg transition text-center font-medium" onClick={() => setIsOpen(false)}>Register</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
