import type { User } from '../types';

// Navigation constants
export const NAV_HEIGHT = 52;
export const STICKY_OFFSET = 72; // NAV_HEIGHT + spacing

// Mock user data
export const CURRENT_USER: User = {
  id: '1',
  name: 'Alexandra Chen',
  headline: 'Senior Product Designer @ TechCorp | UX/UI Specialist',
  profilePicture: 'https://i.pravatar.cc/150?img=5',
  bannerImage: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=300&fit=crop',
  location: 'San Francisco, CA',
  connections: 847,
  profileViews: 234,
  impressions: 1523,
  isVerified: true,
};

// Reaction types
export const REACTION_TYPES = [
  { key: 'like', label: 'Like', icon: '👍', color: '#0A66C2' },
  { key: 'celebrate', label: 'Celebrate', icon: '🎉', color: '#6DAC4F' },
  { key: 'support', label: 'Support', icon: '💡', color: '#DF704D' },
  { key: 'love', label: 'Love', icon: '❤️', color: '#DE1C40' },
  { key: 'insightful', label: 'Insightful', icon: '💡', color: '#F5B000' },
  { key: 'curious', label: 'Curious', icon: '🤔', color: '#8A3FFC' },
] as const;

// Filter options
export const JOB_FILTERS = {
  datePosted: [
    { value: 'any', label: 'Any time' },
    { value: '24h', label: 'Past 24 hours' },
    { value: '7d', label: 'Past week' },
    { value: '30d', label: 'Past month' },
  ],
  experienceLevel: [
    { value: 'internship', label: 'Internship' },
    { value: 'entry', label: 'Entry level' },
    { value: 'associate', label: 'Associate' },
    { value: 'mid-senior', label: 'Mid-Senior level' },
    { value: 'director', label: 'Director' },
    { value: 'executive', label: 'Executive' },
  ],
  employmentType: [
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'temporary', label: 'Temporary' },
    { value: 'internship', label: 'Internship' },
  ],
  remote: [
    { value: 'on-site', label: 'On-site' },
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
  ],
};

export const PEOPLE_FILTERS = {
  connections: [
    { value: '1st', label: '1st connections' },
    { value: '2nd', label: '2nd connections' },
    { value: '3rd', label: '3rd+ connections' },
  ],
};

// Navigation links
export const PRIMARY_NAV_LINKS = [
  { path: '/', icon: 'home', label: 'Home' },
  { path: '/jobs', icon: 'work', label: 'Jobs' },
  { path: '/games', icon: 'games', label: 'Games' },
];

export const BOTTOM_NAV_LINKS = [
  { path: '/', icon: 'home', label: 'Home' },
  { path: '/mynetwork', icon: 'people', label: 'Network' },
  { path: '/post', icon: 'add', label: 'Post' },
  { path: '/notifications', icon: 'notifications', label: 'Notifications' },
  { path: '/jobs', icon: 'work', label: 'Jobs' },
];

// Profile sections
export const PROFILE_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'activity', label: 'Activity' },
];

// Company sections
export const COMPANY_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'jobs', label: 'Jobs' },
  { id: 'people', label: 'People' },
  { id: 'life', label: 'Life' },
];

// Responsive breakpoints (matches Tailwind)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;
