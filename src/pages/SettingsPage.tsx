import React from 'react';
import { motion } from 'framer-motion';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';

interface SettingCategory {
  id: string;
  icon: string;
  title: string;
  description: string;
  path: string;
}

const settingCategories: SettingCategory[] = [
  {
    id: 'account',
    icon: '👤',
    title: 'Account & Sign-in',
    description: 'Manage your account details, email, phone number, and password',
    path: '/settings/account',
  },
  {
    id: 'privacy',
    icon: '🔒',
    title: 'Profile Privacy',
    description: 'Control who can see your profile, connections, and activity',
    path: '/settings/privacy',
  },
  {
    id: 'data',
    icon: '💾',
    title: 'Data Privacy',
    description: 'Download your data, manage permissions, and delete your account',
    path: '/settings/data',
  },
  {
    id: 'communications',
    icon: '✉️',
    title: 'Communications',
    description: 'Choose what emails and notifications you want to receive',
    path: '/settings/communications',
  },
  {
    id: 'advertising',
    icon: '📢',
    title: 'Advertising',
    description: 'Manage how we use your data for advertising preferences',
    path: '/settings/advertising',
  },
  {
    id: 'premium',
    icon: '⭐',
    title: 'Premium Features',
    description: 'Upgrade your account and manage Premium subscription',
    path: '/settings/premium',
  },
];

interface SettingItem {
  id: string;
  label: string;
  description?: string;
  type: 'toggle' | 'dropdown' | 'link';
  value?: boolean | string;
  options?: string[];
}

const accountSettings: SettingItem[] = [
  {
    id: 'email',
    label: 'Email Address',
    description: 'your.email@example.com',
    type: 'link',
  },
  {
    id: 'phone',
    label: 'Phone Number',
    description: '+1 (555) 123-4567',
    type: 'link',
  },
  {
    id: 'password',
    label: 'Change Password',
    description: 'Last changed 3 months ago',
    type: 'link',
  },
  {
    id: '2fa',
    label: 'Two-factor Authentication',
    description: 'Add an extra layer of security to your account',
    type: 'toggle',
    value: false,
  },
  {
    id: 'sessions',
    label: 'Active Sessions',
    description: 'View and manage devices where you\'re logged in',
    type: 'link',
  },
];

const privacySettings: SettingItem[] = [
  {
    id: 'profile-visibility',
    label: 'Profile Visibility',
    description: 'Choose who can see your full profile',
    type: 'dropdown',
    value: 'everyone',
    options: ['Everyone', 'Connections only', 'Only me'],
  },
  {
    id: 'connections-visibility',
    label: 'Connections Visibility',
    description: 'Who can see your connections list',
    type: 'dropdown',
    value: 'connections',
    options: ['Everyone', 'Connections only', 'Only me'],
  },
  {
    id: 'profile-viewing',
    label: 'Profile Viewing Options',
    description: 'Choose whether you\'re shown as having viewed other profiles',
    type: 'dropdown',
    value: 'name-headline',
    options: ['Your name and headline', 'Anonymous', 'Private mode'],
  },
  {
    id: 'activity-broadcast',
    label: 'Share Profile Updates',
    description: 'Notify your network when you update your profile',
    type: 'toggle',
    value: true,
  },
  {
    id: 'mentions',
    label: 'Allow Mentions',
    description: 'Let people mention you in posts and comments',
    type: 'toggle',
    value: true,
  },
];

const communicationSettings: SettingItem[] = [
  {
    id: 'invitations',
    label: 'Invitation Emails',
    description: 'Receive emails when someone sends you an invitation',
    type: 'toggle',
    value: true,
  },
  {
    id: 'messages',
    label: 'Message Notifications',
    description: 'Get notified about new messages',
    type: 'toggle',
    value: true,
  },
  {
    id: 'job-alerts',
    label: 'Job Alert Emails',
    description: 'Receive emails about jobs you might be interested in',
    type: 'toggle',
    value: true,
  },
  {
    id: 'recommendations',
    label: 'Content Recommendations',
    description: 'Get weekly digests of recommended content',
    type: 'dropdown',
    value: 'weekly',
    options: ['Daily', 'Weekly', 'Monthly', 'Never'],
  },
  {
    id: 'network-updates',
    label: 'Network Activity',
    description: 'Stay updated on your connections\' activities',
    type: 'toggle',
    value: true,
  },
];

const SettingsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [settings, setSettings] = React.useState<Record<string, boolean | string>>({
    '2fa': false,
    'activity-broadcast': true,
    'mentions': true,
    'invitations': true,
    'messages': true,
    'job-alerts': true,
    'network-updates': true,
  });

  const handleToggle = (id: string) => {
    setSettings(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredCategories = settingCategories.filter(
    category =>
      category.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedCategory) {
    const category = settingCategories.find(c => c.id === selectedCategory);
    let settingsList: SettingItem[] = [];
    
    if (selectedCategory === 'account') settingsList = accountSettings;
    else if (selectedCategory === 'privacy') settingsList = privacySettings;
    else if (selectedCategory === 'communications') settingsList = communicationSettings;

    return (
      <ThreeColumnLayout
        mainContent={
          <div className="space-y-4">
            {/* Breadcrumb */}
            <div className="card p-3 sm:p-4">
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-xs sm:text-sm text-linkedin-blue hover:underline flex items-center gap-1"
              >
                ← Back to Settings
              </button>
              <h1 className="text-lg sm:text-h1 font-bold mt-2">{category?.title}</h1>
              <p className="text-xs sm:text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
                {category?.description}
              </p>
            </div>

            {/* Settings List */}
            <div className="card divide-y divide-gray-200 dark:divide-gray-700">
              {settingsList.map((setting) => (
                <div key={setting.id} className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
                    <div className="flex-1 min-w-0 w-full sm:w-auto">
                      <h3 className="font-semibold text-sm sm:text-base">{setting.label}</h3>
                      {setting.description && (
                        <p className="text-xs sm:text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
                          {setting.description}
                        </p>
                      )}
                    </div>

                    <div className="flex-shrink-0 w-full sm:w-auto">
                      {setting.type === 'toggle' && (
                        <button
                          onClick={() => handleToggle(setting.id)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            settings[setting.id]
                              ? 'bg-linkedin-blue'
                              : 'bg-gray-300 dark:bg-gray-600'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              settings[setting.id] ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      )}

                      {setting.type === 'dropdown' && (
                        <select
                          value={settings[setting.id] as string}
                          onChange={(e) => setSettings(prev => ({ ...prev, [setting.id]: e.target.value }))}
                          className="w-full sm:w-auto px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-linkedin-blue"
                        >
                          {setting.options?.map((option) => (
                            <option key={option} value={option.toLowerCase()}>
                              {option}
                            </option>
                          ))}
                        </select>
                      )}

                      {setting.type === 'link' && (
                        <button className="text-xs sm:text-sm text-linkedin-blue hover:underline">
                          Edit →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            {selectedCategory === 'data' && (
              <div className="card p-4 sm:p-6 space-y-4">
                <h2 className="text-lg sm:text-h2 font-bold">Your Data Rights</h2>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <h3 className="font-semibold text-sm sm:text-base">Download Your Data</h3>
                    <p className="text-xs sm:text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
                      Request a copy of all your LinkedIn data
                    </p>
                  </button>
                  <button className="w-full text-left p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <h3 className="font-semibold text-sm sm:text-base">Manage Third-Party Apps</h3>
                    <p className="text-xs sm:text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
                      View and revoke access for connected applications
                    </p>
                  </button>
                  <button className="w-full text-left p-3 sm:p-4 border border-red-200 dark:border-red-900 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 transition-colors text-red-600 dark:text-red-400">
                    <h3 className="font-semibold text-sm sm:text-base">Close Account</h3>
                    <p className="text-xs sm:text-sm mt-1">
                      Permanently delete your LinkedIn account and all associated data
                    </p>
                  </button>
                </div>
              </div>
            )}

            {selectedCategory === 'premium' && (
              <div className="card p-4 sm:p-6">
                <div className="text-center py-6 sm:py-8">
                  <div className="text-4xl sm:text-6xl mb-4">⭐</div>
                  <h2 className="text-lg sm:text-h2 font-bold mb-2">Try Premium Free</h2>
                  <p className="text-xs sm:text-sm text-text-secondary dark:text-text-secondary-dark mb-4 sm:mb-6 px-4">
                    Unlock exclusive features and insights with LinkedIn Premium
                  </p>
                  <button className="btn-primary text-sm sm:text-base">Start Free Trial</button>
                </div>
              </div>
            )}
          </div>
        }
        rightColumn={
          <div className="hidden lg:block space-y-4">
            <div className="card p-4">
              <h3 className="font-semibold text-base mb-3">Need Help?</h3>
              <p className="text-sm text-text-secondary dark:text-text-secondary-dark mb-3">
                Find answers in our Help Center
              </p>
              <button className="btn-secondary text-sm w-full">Visit Help Center</button>
            </div>

            <div className="card p-4">
              <h3 className="font-semibold text-base mb-3">Privacy Checkup</h3>
              <p className="text-sm text-text-secondary dark:text-text-secondary-dark mb-3">
                Review your privacy settings in 3 quick steps
              </p>
              <button className="btn-ghost text-sm w-full">Start Checkup</button>
            </div>
          </div>
        }
      />
    );
  }

  return (
    <ThreeColumnLayout
      mainContent={
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="card p-3 sm:p-4 sticky top-16 z-10 shadow-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search settings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 sm:px-4 py-2 pl-9 sm:pl-10 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-linkedin-blue"
              />
              <svg
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Settings Categories Grid */}
          <div className="grid grid-cols-1 gap-4">
            {filteredCategories.map((category) => (
              <motion.div
                key={category.id}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <button
                  onClick={() => setSelectedCategory(category.id)}
                  className="card p-4 sm:p-6 w-full text-left hover:shadow-card-hover transition-shadow group flex flex-row sm:flex-col items-start sm:items-stretch gap-4 sm:gap-0"
                >
                  <div className="text-3xl sm:text-4xl mb-0 sm:mb-3 flex-shrink-0">{category.icon}</div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base sm:text-h2 font-bold mb-1 sm:mb-2 group-hover:text-linkedin-blue transition-colors">
                      {category.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-text-secondary dark:text-text-secondary-dark mb-2 sm:mb-4 line-clamp-2 sm:line-clamp-3">
                      {category.description}
                    </p>
                    <div className="flex items-center text-xs sm:text-sm text-linkedin-blue">
                      <span>Manage</span>
                      <svg
                        className="w-3 h-3 sm:w-4 sm:h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>

          {searchQuery && filteredCategories.length === 0 && (
            <div className="card p-8 text-center">
              <p className="text-text-secondary dark:text-text-secondary-dark">
                No settings found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      }
      rightColumn={
        <div className="hidden lg:block space-y-4">
          <div className="card p-4">
            <h3 className="font-semibold text-base mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left text-sm py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                Download your data
              </button>
              <button className="w-full text-left text-sm py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                Manage email preferences
              </button>
              <button className="w-full text-left text-sm py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                Change password
              </button>
            </div>
          </div>

          <div className="card p-4 bg-gradient-to-br from-linkedin-blue to-linkedin-blue-light text-white">
            <h3 className="font-semibold text-base mb-2">🔒 Your Privacy Matters</h3>
            <p className="text-sm opacity-90 mb-3">
              We're committed to protecting your data and giving you control
            </p>
            <button className="text-sm font-semibold underline">Learn more</button>
          </div>
        </div>
      }
    />
  );
};

export default SettingsPage;
