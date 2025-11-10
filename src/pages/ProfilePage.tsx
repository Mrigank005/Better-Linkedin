import React from 'react';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import StickyRightColumn from '@/components/layout/StickyRightColumn';
import TabNavigation from '@/components/shared/TabNavigation';
import { useTabs } from '@/hooks';
import { CURRENT_USER, PROFILE_SECTIONS } from '@/utils/constants';

const ProfilePage: React.FC = () => {
  const { activeTab, setActiveTab } = useTabs<string>('about');

  return (
    <ThreeColumnLayout
      mainContent={
        <div className="space-y-4">
          {/* Profile Header */}
          <div className="card p-0 overflow-hidden">
            {/* Banner */}
            <div className="h-48 bg-gradient-to-r from-linkedin-blue to-linkedin-blue-light overflow-hidden">
              {CURRENT_USER.bannerImage && (
                <img
                  src={CURRENT_USER.bannerImage}
                  alt="Banner"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Profile Info */}
            <div className="px-8 pb-6">
              <div className="relative -mt-16 mb-4">
                <img
                  src={CURRENT_USER.profilePicture}
                  alt={CURRENT_USER.name}
                  className="w-32 h-32 rounded-full border-4 border-white dark:border-card-dark"
                />
                {CURRENT_USER.isVerified && (
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-linkedin-blue rounded-full flex items-center justify-center text-white text-lg">
                    ✓
                  </div>
                )}
              </div>

              <div className="mb-4">
                <h1 className="text-h1 font-bold">{CURRENT_USER.name}</h1>
                <p className="text-lg text-text-secondary dark:text-text-secondary-dark mt-1">
                  {CURRENT_USER.headline}
                </p>
                <p className="text-sm text-text-tertiary dark:text-text-tertiary-dark mt-2">
                  📍 {CURRENT_USER.location} · {CURRENT_USER.connections} connections
                </p>
              </div>

              <div className="flex gap-3">
                <button className="btn-primary">Edit Profile</button>
                <button className="btn-secondary">Add section</button>
                <button className="btn-ghost">More</button>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="card p-0">
            <TabNavigation
              tabs={PROFILE_SECTIONS.map(section => ({
                id: section.id,
                label: section.label,
              }))}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* About Section */}
          {activeTab === 'about' && (
            <div className="card p-6">
              <h2 className="text-h2 font-bold mb-4">About</h2>
              <p className="text-text-primary dark:text-text-primary-dark leading-relaxed">
                Passionate product designer with 8+ years of experience creating intuitive,
                user-centered digital experiences. Specialized in design systems, UX research,
                and leading cross-functional teams to deliver exceptional products.
              </p>
            </div>
          )}

          {/* Experience Section */}
          {activeTab === 'experience' && (
            <div className="card p-6">
              <div className="flex items-start justify-between mb-6">
                <h2 className="text-h2 font-bold">Experience</h2>
                <button className="btn-ghost text-sm">+ Add</button>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: 'Senior Product Designer',
                    company: 'TechCorp',
                    period: '2021 - Present',
                    location: 'San Francisco, CA',
                    description: 'Leading design initiatives for core product features',
                  },
                  {
                    title: 'Product Designer',
                    company: 'StartupXYZ',
                    period: '2018 - 2021',
                    location: 'Remote',
                    description: 'Designed and shipped multiple product features',
                  },
                ].map((job, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-base">{job.title}</h3>
                      <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                        {job.company} · {job.location}
                      </p>
                      <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-1">
                        {job.period}
                      </p>
                      <p className="text-sm mt-2">{job.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education Section */}
          {activeTab === 'education' && (
            <div className="card p-6">
              <div className="flex items-start justify-between mb-6">
                <h2 className="text-h2 font-bold">Education</h2>
                <button className="btn-ghost text-sm">+ Add</button>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-base">Bachelor of Design</h3>
                  <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                    Stanford University
                  </p>
                  <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-1">
                    2014 - 2018
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Skills Section */}
          {activeTab === 'skills' && (
            <div className="card p-6">
              <div className="flex items-start justify-between mb-6">
                <h2 className="text-h2 font-bold">Skills</h2>
                <button className="btn-ghost text-sm">+ Add</button>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  'User Experience Design',
                  'UI Design',
                  'Figma',
                  'Design Systems',
                  'User Research',
                  'Prototyping',
                  'Wireframing',
                  'Adobe Creative Suite',
                ].map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Other tabs */}
          {(activeTab === 'recommendations' || activeTab === 'activity') && (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-h3 font-semibold mb-2">Nothing to show yet</h3>
              <p className="text-text-secondary dark:text-text-secondary-dark">
                Content for this section will appear here
              </p>
            </div>
          )}
        </div>
      }
      rightColumn={
        <StickyRightColumn>
          {/* Profile Language */}
          <div className="card p-4">
            <h3 className="font-semibold text-base mb-3">Profile Language</h3>
            <select className="input text-sm">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>

          {/* Profile Views */}
          <div className="card p-4">
            <h3 className="font-semibold text-base mb-3">Who's viewed your profile</h3>
            <div className="text-h2 font-bold text-linkedin-blue mb-2">
              {CURRENT_USER.profileViews}
            </div>
            <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
              views in the past 90 days
            </p>
          </div>

          {/* Resources */}
          <div className="card p-4">
            <h3 className="font-semibold text-base mb-3">Resources</h3>
            <div className="space-y-3">
              <button className="w-full text-left text-sm hover:underline">
                📊 Creator mode
              </button>
              <button className="w-full text-left text-sm hover:underline">
                👁️ My network
              </button>
              <button className="w-full text-left text-sm hover:underline">
                📝 Newsletter
              </button>
            </div>
          </div>
        </StickyRightColumn>
      }
    />
  );
};

export default ProfilePage;
