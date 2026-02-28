import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { logger } from '../utils/logger';
import { Bus, LogOut, User as UserIcon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentUser, userRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logger.info('User logged out successfully');
      navigate('/login');
    } catch (error) {
      logger.error('Error logging out', error);
    }
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Bus className="h-6 w-6" />
              <span className="font-bold text-xl tracking-tight">Ebus Tracker</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {currentUser ? (
              <>
                {userRole === 'admin' && (
                  <Link to="/admin" className="hover:bg-indigo-700 px-3 py-2 rounded-md transition-colors">Admin Dashboard</Link>
                )}
                {userRole === 'driver' && (
                  <Link to="/driver" className="hover:bg-indigo-700 px-3 py-2 rounded-md transition-colors">Driver Dashboard</Link>
                )}
                {userRole === 'user' && (
                  <Link to="/user" className="hover:bg-indigo-700 px-3 py-2 rounded-md transition-colors">Search Buses</Link>
                )}
                <div className="flex items-center gap-2 ml-4 border-l border-indigo-400 pl-4">
                  <UserIcon className="h-5 w-5" />
                  <span className="text-sm font-medium">{currentUser.email}</span>
                  <button
                    onClick={handleLogout}
                    className="ml-2 flex items-center gap-1 bg-indigo-700 hover:bg-indigo-800 px-3 py-1.5 rounded-md transition-colors text-sm"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:bg-indigo-700 px-3 py-2 rounded-md transition-colors">Login</Link>
                <Link to="/register" className="bg-white text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-md font-medium transition-colors">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
