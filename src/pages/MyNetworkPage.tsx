import React from 'react';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import StickyLeftColumn from '@/components/layout/StickyLeftColumn';
import StickyRightColumn from '@/components/layout/StickyRightColumn';
import MeCard from '@/components/shared/MeCard';
import TabNavigation from '@/components/shared/TabNavigation';
import { useTabs } from '@/hooks';

// Mock data
const mockInvitations = [
  {
    id: '1',
    name: 'James Wilson',
    headline: 'Senior Software Engineer at Microsoft',
    profilePicture: 'https://i.pravatar.cc/150?img=13',
    mutualConnections: 8,
  },
  {
    id: '2',
    name: 'Emma Davis',
    headline: 'Product Manager at Amazon',
    profilePicture: 'https://i.pravatar.cc/150?img=16',
    mutualConnections: 12,
  },
];

const mockSuggestions = [
  {
    id: '3',
    name: 'Oliver Martinez',
    headline: 'UX Designer at Adobe',
    profilePicture: 'https://i.pravatar.cc/150?img=20',
    mutualConnections: 15,
  },
  {
    id: '4',
    name: 'Sophia Lee',
    headline: 'Data Scientist at Google',
    profilePicture: 'https://i.pravatar.cc/150?img=21',
    mutualConnections: 6,
  },
  {
    id: '5',
    name: 'Lucas Anderson',
    headline: 'Marketing Director at Tesla',
    profilePicture: 'https://i.pravatar.cc/150?img=22',
    mutualConnections: 9,
  },
];

const MyNetworkPage: React.FC = () => {
  const { activeTab, setActiveTab } = useTabs<string>('invitations');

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
            <h1 className="text-h2 font-bold">My Network</h1>
            <p className="text-text-secondary dark:text-text-secondary-dark mt-1">
              Manage your professional relationships
            </p>
          </div>

          {/* Tabs */}
          <div className="card p-0">
            <TabNavigation
              tabs={[
                { id: 'invitations', label: 'Invitations', count: mockInvitations.length },
                { id: 'suggestions', label: 'Suggestions' },
                { id: 'groups', label: 'Groups' },
                { id: 'events', label: 'Events' },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Invitations Tab */}
          {activeTab === 'invitations' && (
            <div className="space-y-4">
              {mockInvitations.map(person => (
                <div key={person.id} className="card p-6">
                  <div className="flex items-start gap-4">
                    <img
                      src={person.profilePicture}
                      alt={person.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base hover:underline cursor-pointer">
                        {person.name}
                      </h3>
                      <p className="text-sm text-text-secondary dark:text-text-secondary-dark line-clamp-2 mt-1">
                        {person.headline}
                      </p>
                      <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-2">
                        {person.mutualConnections} mutual connections
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button className="btn-primary flex-1">Accept</button>
                    <button className="btn-ghost flex-1">Ignore</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Suggestions Tab */}
          {activeTab === 'suggestions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockSuggestions.map(person => (
                <div key={person.id} className="card p-6">
                  <div className="flex flex-col items-center text-center">
                    <img
                      src={person.profilePicture}
                      alt={person.name}
                      className="w-20 h-20 rounded-full mb-3"
                    />
                    <h3 className="font-semibold text-base hover:underline cursor-pointer">
                      {person.name}
                    </h3>
                    <p className="text-sm text-text-secondary dark:text-text-secondary-dark line-clamp-2 mt-1">
                      {person.headline}
                    </p>
                    <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-2">
                      {person.mutualConnections} mutual connections
                    </p>
                    <button className="btn-secondary w-full mt-4">Connect</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Groups Tab */}
          {activeTab === 'groups' && (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">👥</div>
              <h3 className="text-h3 font-semibold mb-2">Join your first group</h3>
              <p className="text-text-secondary dark:text-text-secondary-dark">
                Connect with professionals in your industry
              </p>
              <button className="btn-primary mt-4">Explore Groups</button>
            </div>
          )}

          {/* Events Tab */}
          {activeTab === 'events' && (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="text-h3 font-semibold mb-2">No events yet</h3>
              <p className="text-text-secondary dark:text-text-secondary-dark">
                Discover and attend professional events
              </p>
              <button className="btn-primary mt-4">Find Events</button>
            </div>
          )}
        </div>
      }
      rightColumn={
        <StickyRightColumn>
          {/* Network Insights */}
          <div className="card p-6">
            <h3 className="font-semibold text-base mb-4">Network Insights</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  Profile views
                </span>
                <span className="font-semibold text-linkedin-blue">234</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  Search appearances
                </span>
                <span className="font-semibold text-linkedin-blue">89</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  Connection requests
                </span>
                <span className="font-semibold text-linkedin-blue">{mockInvitations.length}</span>
              </div>
            </div>
          </div>

          {/* People from Your Company */}
          <div className="card p-0 overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-base">People from TechCorp</h3>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {[1, 2, 3].map(i => (
                <div key={i} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex items-start gap-3">
                    <img
                      src={`https://i.pravatar.cc/150?img=${i + 30}`}
                      alt="Colleague"
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm hover:underline cursor-pointer">
                        Colleague {i}
                      </h4>
                      <p className="text-xs text-text-secondary dark:text-text-secondary-dark line-clamp-2">
                        Role at TechCorp
                      </p>
                      <button className="mt-2 btn-secondary text-xs py-1 px-4">
                        Connect
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </StickyRightColumn>
      }
    />
  );
};

export default MyNetworkPage;
