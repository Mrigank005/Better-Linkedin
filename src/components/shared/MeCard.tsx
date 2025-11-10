import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CURRENT_USER } from '@/utils/constants';

const MeCard: React.FC = () => {
  const progressPercentage = 75; // Mock profile strength

  return (
    <div className="card p-0 overflow-hidden">
      {/* Banner */}
      <div className="h-16 bg-gradient-to-r from-linkedin-blue to-linkedin-blue-light" />

      {/* Profile Section */}
      <div className="px-6 pb-4">
        {/* Profile Picture */}
        <div className="relative -mt-8 mb-3">
          <img
            src={CURRENT_USER.profilePicture}
            alt={CURRENT_USER.name}
            className="w-16 h-16 rounded-full border-4 border-white dark:border-card-dark"
          />
          {CURRENT_USER.isVerified && (
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-linkedin-blue rounded-full flex items-center justify-center text-white text-xs">
              ✓
            </div>
          )}
        </div>

        {/* Name & Headline */}
        <Link to="/profile" className="block group">
          <h3 className="font-semibold text-base group-hover:underline">
            {CURRENT_USER.name}
          </h3>
          <p className="text-xs text-text-secondary dark:text-text-secondary-dark line-clamp-2 mt-1">
            {CURRENT_USER.headline}
          </p>
        </Link>

        {/* Profile Strength */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center text-xs mb-2">
            <span className="text-text-secondary dark:text-text-secondary-dark">
              Profile strength
            </span>
            <span className="font-semibold text-linkedin-blue">
              {progressPercentage}%
            </span>
          </div>
          <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-linkedin-blue rounded-full"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-text-secondary dark:text-text-secondary-dark">
              Profile views
            </span>
            <span className="font-semibold text-linkedin-blue">
              {CURRENT_USER.profileViews}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-text-secondary dark:text-text-secondary-dark">
              Post impressions
            </span>
            <span className="font-semibold text-linkedin-blue">
              {CURRENT_USER.impressions}
            </span>
          </div>
        </div>
      </div>

      {/* My Network Section */}
      <Link
        to="/mynetwork"
        className="block px-6 py-3 border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      >
        <div className="flex justify-between items-center">
          <span className="text-xs text-text-secondary dark:text-text-secondary-dark">
            Connections
          </span>
          <span className="text-xs font-semibold">
            {CURRENT_USER.connections}
          </span>
        </div>
        <div className="text-xs font-semibold mt-1">
          My Network Page
        </div>
      </Link>

      {/* Quick Actions */}
      <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-2">
        <Link
          to="/messaging"
          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors text-xs font-semibold"
        >
          <span>✉️</span>
          <span>Messages</span>
        </Link>
        <Link
          to="/notifications"
          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors text-xs font-semibold"
        >
          <span>🔔</span>
          <span>Notifications</span>
        </Link>
      </div>

      {/* Copy Profile URL */}
      <button
        onClick={() => {
          navigator.clipboard.writeText(window.location.origin + '/profile');
          // Could add toast notification here
        }}
        className="w-full px-6 py-3 border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
      >
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span>🔗</span>
          <span>Copy profile URL</span>
        </div>
      </button>
    </div>
  );
};

export default MeCard;
