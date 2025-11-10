import React from 'react';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import StickyRightColumn from '@/components/layout/StickyRightColumn';
import TabNavigation from '@/components/shared/TabNavigation';
import PostCard from '@/components/shared/PostCard';
import JobCard from '@/components/shared/JobCard';
import { useTabs } from '@/hooks';
import type { Post, Job } from '@/types';

// Mock company data
const companyData = {
  name: 'TechCorp',
  tagline: 'Innovating the Future of Technology',
  logo: 'https://logo.clearbit.com/microsoft.com',
  bannerImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=300&fit=crop',
  followers: 2500000,
  industry: 'Technology, Information and Internet',
  companySize: '10,001+ employees',
  founded: '1998',
  website: 'techcorp.com',
  locations: ['Seattle, WA', 'San Francisco, CA', 'New York, NY'],
  about: 'TechCorp is a global technology company that develops, manufactures, licenses, supports, and sells computer software, consumer electronics, personal computers, and related services. Our mission is to empower every person and organization on the planet to achieve more.',
};

const mockPosts: Post[] = [
  {
    id: '1',
    author: {
      id: '1',
      name: 'TechCorp',
      headline: 'Technology Company',
      profilePicture: companyData.logo,
      isVerified: true,
    },
    content: 'Excited to announce our new AI-powered productivity suite! Learn more about how we are transforming the way teams collaborate.',
    images: ['https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop'],
    postedAt: '2024-01-15T10:00:00Z',
    reactions: { like: 1234, celebrate: 567, support: 89, love: 234, insightful: 345, curious: 67 },
    commentCount: 156,
    shareCount: 89,
  },
];

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: { id: '1', name: companyData.name, logo: companyData.logo },
    location: 'Seattle, WA',
    salary: { min: 150000, max: 200000, currency: '$' },
    postedDate: '2024-01-14T00:00:00Z',
    isEasyApply: true,
    experienceLevel: 'Mid-Senior level',
    employmentType: 'Full-time',
    applicants: 234,
  },
  {
    id: '2',
    title: 'Product Designer',
    company: { id: '1', name: companyData.name, logo: companyData.logo },
    location: 'San Francisco, CA',
    salary: { min: 130000, max: 170000, currency: '$' },
    postedDate: '2024-01-13T00:00:00Z',
    isEasyApply: true,
    experienceLevel: 'Associate',
    employmentType: 'Full-time',
    applicants: 156,
  },
];

const mockEmployees = [
  {
    id: '1',
    name: 'Alice Thompson',
    headline: 'Senior Software Engineer',
    profilePicture: 'https://i.pravatar.cc/150?img=30',
    mutualConnections: 12,
  },
  {
    id: '2',
    name: 'Bob Martinez',
    headline: 'Product Manager',
    profilePicture: 'https://i.pravatar.cc/150?img=31',
    mutualConnections: 8,
  },
  {
    id: '3',
    name: 'Carol Lee',
    headline: 'UX Designer',
    profilePicture: 'https://i.pravatar.cc/150?img=32',
    mutualConnections: 15,
  },
  {
    id: '4',
    name: 'David Kim',
    headline: 'Data Scientist',
    profilePicture: 'https://i.pravatar.cc/150?img=33',
    mutualConnections: 6,
  },
];

const CompanyPage: React.FC = () => {
  const { activeTab, setActiveTab } = useTabs<string>('home');
  const [isFollowing, setIsFollowing] = React.useState(false);

  return (
    <ThreeColumnLayout
      mainContent={
        <div className="space-y-4">
          {/* Company Header */}
          <div className="card p-0 overflow-hidden">
            {/* Banner */}
            <div className="h-48 bg-gradient-to-r from-linkedin-blue to-linkedin-blue-light overflow-hidden">
              {companyData.bannerImage && (
                <img
                  src={companyData.bannerImage}
                  alt="Company banner"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Company Info */}
            <div className="px-8 pb-6">
              <div className="relative -mt-16 mb-4">
                <img
                  src={companyData.logo}
                  alt={companyData.name}
                  className="w-32 h-32 rounded bg-white p-2 border-4 border-white dark:border-card-dark"
                />
              </div>

              <div className="mb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-h1 font-bold">{companyData.name}</h1>
                    <p className="text-lg text-text-secondary dark:text-text-secondary-dark mt-1">
                      {companyData.tagline}
                    </p>
                    <p className="text-sm text-text-tertiary dark:text-text-tertiary-dark mt-2">
                      {companyData.industry} · {(companyData.followers / 1000000).toFixed(1)}M followers
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={isFollowing ? 'btn-ghost' : 'btn-primary'}
                >
                  {isFollowing ? '✓ Following' : '+ Follow'}
                </button>
                <button className="btn-secondary">Visit Website</button>
                <button className="btn-ghost">More</button>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="card p-0">
            <TabNavigation
              tabs={[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'jobs', label: 'Jobs', count: mockJobs.length },
                { id: 'people', label: 'People' },
                { id: 'life', label: 'Life' },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Home Tab - Posts */}
          {activeTab === 'home' && (
            <div className="space-y-4">
              {mockPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {/* About Tab */}
          {activeTab === 'about' && (
            <div className="card p-6 space-y-6">
              <div>
                <h2 className="text-h2 font-bold mb-3">About</h2>
                <p className="text-text-primary dark:text-text-primary-dark leading-relaxed">
                  {companyData.about}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-sm text-text-secondary dark:text-text-secondary-dark mb-2">
                    Industry
                  </h3>
                  <p className="text-sm">{companyData.industry}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-sm text-text-secondary dark:text-text-secondary-dark mb-2">
                    Company size
                  </h3>
                  <p className="text-sm">{companyData.companySize}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-sm text-text-secondary dark:text-text-secondary-dark mb-2">
                    Founded
                  </h3>
                  <p className="text-sm">{companyData.founded}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-sm text-text-secondary dark:text-text-secondary-dark mb-2">
                    Website
                  </h3>
                  <a href={`https://${companyData.website}`} className="text-sm text-linkedin-blue hover:underline">
                    {companyData.website}
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-sm text-text-secondary dark:text-text-secondary-dark mb-2">
                  Locations
                </h3>
                <div className="flex flex-wrap gap-2">
                  {companyData.locations.map((location, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm"
                    >
                      📍 {location}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Jobs Tab */}
          {activeTab === 'jobs' && (
            <div className="space-y-4">
              <div className="card p-4">
                <h2 className="text-h2 font-bold">Open positions ({mockJobs.length})</h2>
              </div>
              {mockJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          {/* People Tab */}
          {activeTab === 'people' && (
            <div>
              <div className="card p-4 mb-4">
                <h2 className="text-h2 font-bold">Employees on LinkedIn</h2>
                <p className="text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
                  {mockEmployees.length} employees found
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockEmployees.map(employee => (
                  <div key={employee.id} className="card p-6">
                    <div className="flex items-start gap-4">
                      <img
                        src={employee.profilePicture}
                        alt={employee.name}
                        className="w-16 h-16 rounded-full"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base hover:underline cursor-pointer">
                          {employee.name}
                        </h3>
                        <p className="text-sm text-text-secondary dark:text-text-secondary-dark line-clamp-2 mt-1">
                          {employee.headline}
                        </p>
                        <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-2">
                          {employee.mutualConnections} mutual connections
                        </p>
                        <button className="btn-secondary text-sm mt-3">
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Life Tab */}
          {activeTab === 'life' && (
            <div>
              <div className="card p-4 mb-4">
                <h2 className="text-h2 font-bold">Life at {companyData.name}</h2>
                <p className="text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
                  See what it's like to work here
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="card p-0 overflow-hidden cursor-pointer hover:shadow-card-hover transition-shadow">
                    <img
                      src={`https://images.unsplash.com/photo-${1497366000000 + i * 100000}?w=600&h=400&fit=crop`}
                      alt={`Company life ${i}`}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <p className="text-sm font-medium">Team collaboration</p>
                      <p className="text-xs text-text-secondary dark:text-text-secondary-dark mt-1">
                        Our culture and values
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      }
      rightColumn={
        <StickyRightColumn>
          {/* Similar Companies */}
          <div className="card p-4">
            <h3 className="font-semibold text-base mb-3">Similar Companies</h3>
            <div className="space-y-3">
              {[
                { name: 'Google', logo: 'https://logo.clearbit.com/google.com', followers: 20000000 },
                { name: 'Apple', logo: 'https://logo.clearbit.com/apple.com', followers: 15000000 },
                { name: 'Amazon', logo: 'https://logo.clearbit.com/amazon.com', followers: 18000000 },
              ].map((company, index) => (
                <div key={index} className="flex items-center gap-3">
                  <img src={company.logo} alt={company.name} className="w-12 h-12 rounded" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm hover:underline cursor-pointer truncate">
                      {company.name}
                    </h4>
                    <p className="text-xs text-text-secondary dark:text-text-secondary-dark">
                      {(company.followers / 1000000).toFixed(1)}M followers
                    </p>
                  </div>
                  <button className="btn-ghost text-xs py-1 px-3">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Company Stats */}
          <div className="card p-4">
            <h3 className="font-semibold text-base mb-3">Company Insights</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  Employees on LinkedIn
                </span>
                <span className="font-semibold">10,234</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary dark:text-text-secondary-dark">
                  New hires (30 days)
                </span>
                <span className="font-semibold text-green-600">+156</span>
              </div>
            </div>
          </div>
        </StickyRightColumn>
      }
    />
  );
};

export default CompanyPage;
