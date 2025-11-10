import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import StickyRightColumn from '@/components/layout/StickyRightColumn';
import TabNavigation from '@/components/shared/TabNavigation';
import JobCard from '@/components/shared/JobCard';
import { useTabs } from '@/hooks';
import { JOB_FILTERS, PEOPLE_FILTERS } from '@/utils/constants';
import type { Job, Connection, Company } from '@/types';

// Mock search results
const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior UX Designer',
    company: { id: '1', name: 'Adobe', logo: 'https://logo.clearbit.com/adobe.com' },
    location: 'San Jose, CA',
    salary: { min: 130000, max: 170000, currency: '$' },
    postedDate: '2024-01-14T00:00:00Z',
    isEasyApply: true,
    experienceLevel: 'Mid-Senior level',
    employmentType: 'Full-time',
    applicants: 52,
  },
  {
    id: '2',
    title: 'Product Designer',
    company: { id: '2', name: 'Figma', logo: 'https://logo.clearbit.com/figma.com' },
    location: 'Remote',
    salary: { min: 120000, max: 160000, currency: '$' },
    postedDate: '2024-01-13T00:00:00Z',
    isEasyApply: true,
    experienceLevel: 'Associate',
    employmentType: 'Full-time',
  },
];

const mockPeople = [
  {
    id: '1',
    name: 'Jessica Martinez',
    headline: 'Product Designer @ Apple | Design Systems',
    profilePicture: 'https://i.pravatar.cc/150?img=25',
    mutualConnections: 12,
    isConnected: false,
  },
  {
    id: '2',
    name: 'David Kim',
    headline: 'Senior UX Researcher @ Google',
    profilePicture: 'https://i.pravatar.cc/150?img=26',
    mutualConnections: 8,
    isConnected: false,
  },
];

const mockCompanies = [
  {
    id: '1',
    name: 'Apple',
    tagline: 'Think Different',
    logo: 'https://logo.clearbit.com/apple.com',
    followers: 15000000,
    industry: 'Technology',
    size: '10,001+ employees',
    founded: '1976',
    website: 'apple.com',
    locations: ['Cupertino, CA'],
  },
  {
    id: '2',
    name: 'Google',
    tagline: "Don't be evil",
    logo: 'https://logo.clearbit.com/google.com',
    followers: 20000000,
    industry: 'Technology',
    size: '10,001+ employees',
    founded: '1998',
    website: 'google.com',
    locations: ['Mountain View, CA'],
  },
];

const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { activeTab, setActiveTab } = useTabs<string>('jobs');
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [showMoreTabs, setShowMoreTabs] = useState(false);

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

  const mainTabs = [
    { id: 'jobs', label: 'Jobs' },
    { id: 'people', label: 'People' },
    { id: 'companies', label: 'Companies' },
  ];

  const moreTabs = [
    { id: 'posts', label: 'Posts' },
    { id: 'groups', label: 'Groups' },
  ];

  return (
    <ThreeColumnLayout
      mainContent={
        <div className="space-y-4">
          {/* Search Query Display */}
          <div className="card p-6">
            <h1 className="text-h2 font-bold">Search results for "{query}"</h1>
            <p className="text-text-secondary dark:text-text-secondary-dark mt-1">
              {activeTab === 'jobs' && `${mockJobs.length} jobs found`}
              {activeTab === 'people' && `${mockPeople.length} people found`}
              {activeTab === 'companies' && `${mockCompanies.length} companies found`}
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="card p-0">
            <div className="flex items-center border-b border-gray-200 dark:border-gray-700">
              <div className="flex-1">
                <TabNavigation
                  tabs={mainTabs}
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                />
              </div>
              <div className="relative px-4">
                <button
                  onClick={() => setShowMoreTabs(!showMoreTabs)}
                  className="px-4 py-3 text-sm font-medium text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark"
                >
                  See more ▾
                </button>
                {showMoreTabs && (
                  <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-card-dark rounded-card shadow-card-hover z-10">
                    {moreTabs.map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setShowMoreTabs(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 first:rounded-t-card last:rounded-b-card"
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Jobs Results */}
          {activeTab === 'jobs' && (
            <div className="space-y-4">
              {mockJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          {/* People Results */}
          {activeTab === 'people' && (
            <div className="space-y-4">
              {mockPeople.map(person => (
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
                    <button className="btn-secondary">
                      Connect
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Companies Results */}
          {activeTab === 'companies' && (
            <div className="space-y-4">
              {mockCompanies.map(company => (
                <div key={company.id} className="card p-6">
                  <div className="flex items-start gap-4">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="w-16 h-16 rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base hover:underline cursor-pointer">
                        {company.name}
                      </h3>
                      <p className="text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
                        {company.tagline}
                      </p>
                      <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-2">
                        {(company.followers / 1000000).toFixed(1)}M followers · {company.industry}
                      </p>
                    </div>
                    <button className="btn-secondary">
                      Follow
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Posts/Groups Empty State */}
          {(activeTab === 'posts' || activeTab === 'groups') && (
            <div className="card p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-h3 font-semibold mb-2">No {activeTab} found</h3>
              <p className="text-text-secondary dark:text-text-secondary-dark">
                Try adjusting your search query
              </p>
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

            {/* Job Filters */}
            {activeTab === 'jobs' && (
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

                {/* Salary Range */}
                <div className="p-4">
                  <h4 className="font-semibold text-sm mb-3">Salary Range</h4>
                  <input
                    type="range"
                    min="0"
                    max="200000"
                    step="10000"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-text-secondary dark:text-text-secondary-dark mt-2">
                    <span>$0</span>
                    <span>$200k+</span>
                  </div>
                </div>
              </div>
            )}

            {/* People Filters */}
            {activeTab === 'people' && (
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {/* Connections */}
                <div className="p-4">
                  <h4 className="font-semibold text-sm mb-3">Connections</h4>
                  <div className="space-y-2">
                    {PEOPLE_FILTERS.connections.map(option => (
                      <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedFilters.connections?.includes(option.value)}
                          onChange={() => toggleFilter('connections', option.value)}
                          className="w-4 h-4 text-linkedin-blue rounded"
                        />
                        <span className="text-sm">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div className="p-4">
                  <h4 className="font-semibold text-sm mb-3">Location</h4>
                  <input
                    type="text"
                    placeholder="Add a location"
                    className="input text-sm"
                  />
                </div>

                {/* Current Company */}
                <div className="p-4">
                  <h4 className="font-semibold text-sm mb-3">Current Company</h4>
                  <input
                    type="text"
                    placeholder="Add a company"
                    className="input text-sm"
                  />
                </div>

                {/* School */}
                <div className="p-4">
                  <h4 className="font-semibold text-sm mb-3">School</h4>
                  <input
                    type="text"
                    placeholder="Add a school"
                    className="input text-sm"
                  />
                </div>
              </div>
            )}

            {/* Company Filters */}
            {activeTab === 'companies' && (
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                <div className="p-4">
                  <h4 className="font-semibold text-sm mb-3">Industry</h4>
                  <div className="space-y-2">
                    {['Technology', 'Finance', 'Healthcare', 'Education'].map(industry => (
                      <label key={industry} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedFilters.industry?.includes(industry)}
                          onChange={() => toggleFilter('industry', industry)}
                          className="w-4 h-4 text-linkedin-blue rounded"
                        />
                        <span className="text-sm">{industry}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </StickyRightColumn>
      }
    />
  );
};

export default SearchResultsPage;
