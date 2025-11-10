import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { CURRENT_USER, NAV_HEIGHT } from '@/utils/constants';

const TopNavigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSearchSuggestions(false);
    }
  };

  const navLinks = [
    { path: '/', icon: '🏠', label: 'Home' },
    { path: '/jobs', icon: '💼', label: 'Jobs' },
    { path: '/mynetwork', icon: '👥', label: 'Network' },
  ];

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-card-dark border-b border-gray-200 dark:border-gray-700"
      style={{ height: NAV_HEIGHT }}
    >
      <div className="max-w-container mx-auto px-4 h-full flex items-center justify-between">
        {/* Left: Logo & Search */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center">
            <div className="w-9 h-9 bg-linkedin-blue rounded flex items-center justify-center text-white font-bold text-xl">
              in
            </div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative hidden md:block">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSearchSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 200)}
                className="w-72 pl-10 pr-4 py-2 bg-background-light dark:bg-gray-700 rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-linkedin-blue"
              />
            </div>

            {/* Search Suggestions */}
            {showSearchSuggestions && searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-2 w-full bg-white dark:bg-card-dark rounded-card shadow-card-hover overflow-hidden"
              >
                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-sm">
                    Search for "{searchQuery}"
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </div>

        {/* Center: Navigation Links */}
        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="relative px-6 py-3 flex flex-col items-center gap-1 text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark transition-colors group"
            >
              <span className="text-xl">{link.icon}</span>
              <span className="text-xs font-medium">{link.label}</span>
              
              {isActive(link.path) && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-linkedin-blue"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Right: Profile & Settings */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
            aria-label="Toggle theme"
          >
            <span className="text-xl">{theme === 'light' ? '🌙' : '☀️'}</span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            >
              <img
                src={CURRENT_USER.profilePicture}
                alt={CURRENT_USER.name}
                className="w-6 h-6 rounded-full"
              />
              <span className="text-xs hidden lg:block text-text-primary dark:text-text-primary-dark">
                Me ▾
              </span>
            </button>

            {showProfileMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-card-dark rounded-card shadow-card-hover overflow-hidden"
              >
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <img
                      src={CURRENT_USER.profilePicture}
                      alt={CURRENT_USER.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <div className="font-semibold text-sm">{CURRENT_USER.name}</div>
                      <div className="text-xs text-text-secondary dark:text-text-secondary-dark line-clamp-1">
                        {CURRENT_USER.headline}
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/profile"
                    className="block mt-3 text-center text-sm text-linkedin-blue font-medium hover:underline"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    View Profile
                  </Link>
                </div>

                <div className="p-2">
                  <Link
                    to="/settings"
                    className="block px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    Settings & Privacy
                  </Link>
                  <Link
                    to="/games"
                    className="block px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    Try Games
                  </Link>
                  <button
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                    onClick={() => {
                      setShowProfileMenu(false);
                      // Handle sign out
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNavigation;
