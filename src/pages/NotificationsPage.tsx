import React from 'react';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import StickyLeftColumn from '@/components/layout/StickyLeftColumn';
import StickyRightColumn from '@/components/layout/StickyRightColumn';
import MeCard from '@/components/shared/MeCard';
import TabNavigation from '@/components/shared/TabNavigation';
import JobCard from '@/components/shared/JobCard';
import { useTabs } from '@/hooks';
import type { Notification, Job } from '@/types';

// Mock notifications
const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'reaction',
    actor: {
      name: 'Sarah Johnson',
      profilePicture: 'https://i.pravatar.cc/150?img=9',
    },
    content: 'liked your post about design systems',
    timestamp: '2024-01-15T10:30:00Z',
    isRead: false,
    link: '/feed',
  },
  {
    id: '2',
    type: 'connection',
    actor: {
      name: 'Michael Chen',
      profilePicture: 'https://i.pravatar.cc/150?img=12',
    },
    content: 'accepted your connection request',
    timestamp: '2024-01-15T09:15:00Z',
    isRead: false,
    link: '/mynetwork',
  },
  {
    id: '3',
    type: 'job',
    content: 'New job posting: Senior UX Designer at Google',
    timestamp: '2024-01-15T08:00:00Z',
    isRead: true,
    link: '/jobs',
  },
];

const mockJob: Job = {
  id: '1',
  title: 'Senior UX Designer',
  company: { id: '1', name: 'Google', logo: 'https://logo.clearbit.com/google.com' },
  location: 'Mountain View, CA',
  postedDate: '2024-01-15T00:00:00Z',
  isEasyApply: true,
  experienceLevel: 'Mid-Senior level',
  employmentType: 'Full-time',
};

const NotificationsPage: React.FC = () => {
  const { activeTab, setActiveTab } = useTabs<string>('all');
  const [notifications] = React.useState(mockNotifications);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'reaction':
        return '👍';
      case 'connection':
        return '🤝';
      case 'job':
        return '💼';
      case 'mention':
        return '@';
      case 'message':
        return '💬';
      default:
        return '🔔';
    }
  };

  const filteredNotifications = notifications.filter((notif) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'mentions') return notif.type === 'mention' || notif.type === 'reaction';
    if (activeTab === 'network') return notif.type === 'connection';
    if (activeTab === 'jobs') return notif.type === 'job';
    return true;
  });

  const markAllAsRead = () => {
    console.log('Marking all notifications as read');
  };

  return (
    <ThreeColumnLayout
      leftColumn={
        <StickyLeftColumn>
          <MeCard />
        </StickyLeftColumn>
      }
      mainContent={
        <div className="space-y-4">
          {/* Page Header */}
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h1 className="text-h2 font-bold">Notifications</h1>
              <button 
                onClick={markAllAsRead}
                className="text-sm text-linkedin-blue hover:underline"
              >
                Mark all as read
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="card p-0">
            <TabNavigation
              tabs={[
                { id: 'all', label: 'All' },
                { id: 'mentions', label: 'Mentions & Reactions' },
                { id: 'network', label: 'Network' },
                { id: 'jobs', label: 'Job Updates' },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Notifications List */}
          <div className="card p-0 overflow-hidden">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer ${
                    !notification.isRead ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {notification.actor ? (
                      <div className="relative">
                        <img
                          src={notification.actor.profilePicture}
                          alt={notification.actor.name}
                          className="w-12 h-12 rounded-full"
                        />
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white dark:bg-card-dark rounded-full flex items-center justify-center text-sm">
                          {getNotificationIcon(notification.type)}
                        </div>
                      </div>
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-2xl">
                        {getNotificationIcon(notification.type)}
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        {notification.actor && (
                          <span className="font-semibold">{notification.actor.name} </span>
                        )}
                        <span className="text-text-secondary dark:text-text-secondary-dark">
                          {notification.content}
                        </span>
                      </p>
                      <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-1">
                        {formatTime(notification.timestamp)}
                      </p>
                    </div>

                    {!notification.isRead && (
                      <div className="w-2 h-2 bg-linkedin-blue rounded-full flex-shrink-0 mt-2" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {filteredNotifications.length === 0 && (
              <div className="p-12 text-center">
                <div className="text-6xl mb-4">🔔</div>
                <h3 className="text-h3 font-semibold mb-2">No notifications</h3>
                <p className="text-text-secondary dark:text-text-secondary-dark">
                  You're all caught up!
                </p>
              </div>
            )}
          </div>
        </div>
      }
      rightColumn={
        <StickyRightColumn>
          {/* Job Recommendation */}
          <div className="card p-0 overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-base">Recommended for you</h3>
            </div>
            <div className="p-4">
              <JobCard job={mockJob} />
            </div>
          </div>

          {/* Network Activity */}
          <div className="card p-4">
            <h3 className="font-semibold text-base mb-3">Network Activity</h3>
            <div className="space-y-3">
              <div className="text-sm">
                <span className="font-semibold">3 connections</span>
                <span className="text-text-secondary dark:text-text-secondary-dark">
                  {' '}
                  have work anniversaries this week
                </span>
              </div>
              <div className="text-sm">
                <span className="font-semibold">5 people</span>
                <span className="text-text-secondary dark:text-text-secondary-dark">
                  {' '}
                  you know are hiring
                </span>
              </div>
            </div>
          </div>
        </StickyRightColumn>
      }
    />
  );
};

export default NotificationsPage;
