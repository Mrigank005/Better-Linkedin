import React, { useState } from 'react';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import StickyLeftColumn from '@/components/layout/StickyLeftColumn';
import StickyRightColumn from '@/components/layout/StickyRightColumn';
import MeCard from '@/components/shared/MeCard';
import TabNavigation from '@/components/shared/TabNavigation';
import PostCard from '@/components/shared/PostCard';
import JobCard from '@/components/shared/JobCard';
import { useTabs } from '@/hooks';
import type { Post, Job } from '@/types';

// Mock data
const mockPosts: Post[] = [
  {
    id: '1',
    author: {
      id: '2',
      name: 'Sarah Johnson',
      headline: 'Product Manager @ Google | Ex-Meta',
      profilePicture: 'https://i.pravatar.cc/150?img=9',
      isVerified: true,
    },
    content: 'Excited to share that our team just launched a new feature that will help millions of users! 🚀\n\nBuilding products that matter is what drives me every day. Grateful to work with such an amazing team.',
    postedAt: '2024-01-15T10:30:00Z',
    reactions: {
      like: 234,
      celebrate: 89,
      support: 23,
      love: 45,
      insightful: 12,
      curious: 5,
    },
    commentCount: 48,
    shareCount: 12,
  },
  {
    id: '2',
    author: {
      id: '3',
      name: 'Michael Chen',
      headline: 'Software Engineer | AI/ML Enthusiast',
      profilePicture: 'https://i.pravatar.cc/150?img=12',
    },
    content: 'Just published my thoughts on the future of AI in software development. Would love to hear your perspectives!\n\nLink in comments 👇',
    images: ['https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop'],
    postedAt: '2024-01-15T08:15:00Z',
    reactions: {
      like: 156,
      celebrate: 34,
      support: 12,
      love: 8,
      insightful: 67,
      curious: 23,
    },
    commentCount: 29,
    shareCount: 8,
  },
];

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Product Designer',
    company: {
      id: '1',
      name: 'Airbnb',
      logo: 'https://logo.clearbit.com/airbnb.com',
    },
    location: 'San Francisco, CA (Hybrid)',
    salary: {
      min: 140000,
      max: 180000,
      currency: '$',
    },
    postedDate: '2024-01-14T00:00:00Z',
    isEasyApply: true,
    experienceLevel: 'Mid-Senior level',
    employmentType: 'Full-time',
    applicants: 47,
  },
  {
    id: '2',
    title: 'UX Researcher',
    company: {
      id: '2',
      name: 'Spotify',
      logo: 'https://logo.clearbit.com/spotify.com',
    },
    location: 'Remote',
    postedDate: '2024-01-13T00:00:00Z',
    isEasyApply: false,
    experienceLevel: 'Associate',
    employmentType: 'Full-time',
  },
];

const HomePage: React.FC = () => {
  const [postContent, setPostContent] = useState('');
  const { activeTab, setActiveTab } = useTabs<string>('forYou');

  const handleCreatePost = () => {
    console.log('Creating post:', postContent);
    setPostContent('');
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
          {/* Direct Post Input */}
          <div className="card p-4">
            <div className="flex items-start gap-3">
              <img
                src="https://i.pravatar.cc/150?img=5"
                alt="You"
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <textarea
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="What do you want to talk about?"
                  className="w-full resize-none border-none focus:outline-none bg-transparent text-sm"
                  rows={3}
                />
              </div>
            </div>

            {/* Post Actions */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                  <span className="text-xl">📷</span>
                  <span className="text-sm font-medium hidden sm:inline">Photo</span>
                </button>
                <button className="px-4 py-2 flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                  <span className="text-xl">🎥</span>
                  <span className="text-sm font-medium hidden sm:inline">Video</span>
                </button>
                <button className="px-4 py-2 flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                  <span className="text-xl">📝</span>
                  <span className="text-sm font-medium hidden sm:inline">Article</span>
                </button>
              </div>

              <button
                onClick={handleCreatePost}
                disabled={!postContent.trim()}
                className={`btn-primary ${!postContent.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Post
              </button>
            </div>
          </div>

          {/* Feed Toggle */}
          <div className="card p-0">
            <TabNavigation
              tabs={[
                { id: 'forYou', label: 'For You' },
                { id: 'following', label: 'Following' },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Feed Posts */}
          <div className="space-y-4">
            {mockPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

            {/* Load More */}
            <div className="card p-4 text-center">
              <button className="btn-ghost">
                Load more posts
              </button>
            </div>
          </div>
        </div>
      }
      rightColumn={
        <StickyRightColumn>
          {/* Jobs Module */}
          <div className="card p-0 overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-base">Jobs for you</h3>
            </div>
            <div className="p-4 space-y-4">
              {mockJobs.slice(0, 2).map((job) => (
                <div key={job.id} className="pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0 last:pb-0">
                  <JobCard job={job} />
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <a href="/jobs" className="text-sm font-semibold text-linkedin-blue hover:underline">
                Show all jobs →
              </a>
            </div>
          </div>

          {/* People You May Know */}
          <div className="card p-0 overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-base">People you may know</h3>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex items-start gap-3">
                    <img
                      src={`https://i.pravatar.cc/150?img=${i + 10}`}
                      alt="Person"
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm hover:underline cursor-pointer">
                        Person {i}
                      </h4>
                      <p className="text-xs text-text-secondary dark:text-text-secondary-dark line-clamp-2">
                        Role at Company
                      </p>
                      <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-1">
                        12 mutual connections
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

export default HomePage;
