import React, { useState } from 'react';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import StickyRightColumn from '@/components/layout/StickyRightColumn';
import TabNavigation from '@/components/shared/TabNavigation';
import JobCard from '@/components/shared/JobCard';
import { useTabs } from '@/hooks';
import type { Job } from '@/types';
import { JOB_FILTERS } from '@/utils/constants';

// Mock jobs data
const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Product Designer',
    company: { id: '1', name: 'Airbnb', logo: 'https://logo.clearbit.com/airbnb.com' },
    location: 'San Francisco, CA (Hybrid)',
    salary: { min: 140000, max: 180000, currency: '$' },
    postedDate: '2024-01-14T00:00:00Z',
    isEasyApply: true,
    experienceLevel: 'Mid-Senior level',
    employmentType: 'Full-time',
    applicants: 47,
  },
  {
    id: '2',
    title: 'UX Researcher',
    company: { id: '2', name: 'Spotify', logo: 'https://logo.clearbit.com/spotify.com' },
    location: 'Remote',
    postedDate: '2024-01-13T00:00:00Z',
    isEasyApply: false,
    experienceLevel: 'Associate',
    employmentType: 'Full-time',
  },
  {
    id: '3',
    title: 'Lead UX Designer',
    company: { id: '3', name: 'Netflix', logo: 'https://logo.clearbit.com/netflix.com' },
    location: 'Los Angeles, CA',
    salary: { min: 160000, max: 220000, currency: '$' },
    postedDate: '2024-01-12T00:00:00Z',
    isEasyApply: true,
    experienceLevel: 'Director',
    employmentType: 'Full-time',
    applicants: 89,
  },
];

const JobsPage: React.FC = () => {
  const { activeTab, setActiveTab } = useTabs<string>('recommended');
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});

  const toggleFilter = (category: string, value: string) => {
    setSelectedFilters(prev => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      
      return { ...prev, [category]: updated };
    });
  };

  const clearFilters = () => {
    setSelectedFilters({});
  };

  const filterCount = Object.values(selectedFilters).flat().length;

  return (
    <ThreeColumnLayout
      mainContent={
        <div className="space-y-4">
          {/* Page Header */}
          <div className="card p-6">
            <h1 className="text-h2 font-bold">Jobs</h1>
            <p className="text-text-secondary dark:text-text-secondary-dark mt-1">
              Based on your profile and search history
            </p>
          </div>

          {/* Tabs */}
          <div className="card p-0">
            <TabNavigation
              tabs={[
                { id: 'recommended', label: 'Recommended', count: mockJobs.length },
                { id: 'saved', label: 'Saved' },
                { id: 'applications', label: 'My Applications' },
                { id: 'alerts', label: 'Job Alerts' },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Jobs List */}
          {activeTab === 'recommended' && (
            <div className="space-y-4">
              {mockJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">🔖</div>
              <h3 className="text-h3 font-semibold mb-2">No saved jobs yet</h3>
              <p className="text-text-secondary dark:text-text-secondary-dark">
                Save jobs to easily find them later
              </p>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-h3 font-semibold mb-2">No applications yet</h3>
              <p className="text-text-secondary dark:text-text-secondary-dark">
                Your job applications will appear here
              </p>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">🔔</div>
              <h3 className="text-h3 font-semibold mb-2">No job alerts</h3>
              <p className="text-text-secondary dark:text-text-secondary-dark">
                Create alerts to get notified about new opportunities
              </p>
              <button className="btn-primary mt-4">Create Alert</button>
            </div>
          )}
        </div>
      }
      rightColumn={
        <StickyRightColumn>
          {/* Filter Panel */}
          <div className="card p-0 overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-base">
                Filters
                {filterCount > 0 && (
                  <span className="ml-2 px-2 py-1 bg-linkedin-blue text-white text-xs rounded-full">
                    {filterCount}
                  </span>
                )}
              </h3>
              {filterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-linkedin-blue hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {/* Date Posted */}
              <div className="p-4">
                <h4 className="font-semibold text-sm mb-3">Date Posted</h4>
                <div className="space-y-2">
                  {JOB_FILTERS.datePosted.map(option => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="datePosted"
                        value={option.value}
                        checked={selectedFilters.datePosted?.includes(option.value)}
                        onChange={() => toggleFilter('datePosted', option.value)}
                        className="w-4 h-4 text-linkedin-blue"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="p-4">
                <h4 className="font-semibold text-sm mb-3">Experience Level</h4>
                <div className="space-y-2">
                  {JOB_FILTERS.experienceLevel.map(option => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.experienceLevel?.includes(option.value)}
                        onChange={() => toggleFilter('experienceLevel', option.value)}
                        className="w-4 h-4 text-linkedin-blue rounded"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Employment Type */}
              <div className="p-4">
                <h4 className="font-semibold text-sm mb-3">Employment Type</h4>
                <div className="space-y-2">
                  {JOB_FILTERS.employmentType.map(option => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.employmentType?.includes(option.value)}
                        onChange={() => toggleFilter('employmentType', option.value)}
                        className="w-4 h-4 text-linkedin-blue rounded"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Remote */}
              <div className="p-4">
                <h4 className="font-semibold text-sm mb-3">Remote</h4>
                <div className="space-y-2">
                  {JOB_FILTERS.remote.map(option => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.remote?.includes(option.value)}
                        onChange={() => toggleFilter('remote', option.value)}
                        className="w-4 h-4 text-linkedin-blue rounded"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Job Search Tips */}
          <div className="card p-4">
            <h3 className="font-semibold text-base mb-3">💡 Job Search Tips</h3>
            <ul className="space-y-2 text-sm text-text-secondary dark:text-text-secondary-dark">
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>Keep your profile updated</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>Set up job alerts for new opportunities</span>
              </li>
              <li className="flex items-start gap-2">
                <span>•</span>
                <span>Customize your resume for each application</span>
              </li>
            </ul>
          </div>
        </StickyRightColumn>
      }
    />
  );
};

export default JobsPage;
