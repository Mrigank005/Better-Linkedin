// User Types
export interface User {
  id: string;
  name: string;
  headline: string;
  profilePicture: string;
  bannerImage?: string;
  location: string;
  connections: number;
  profileViews: number;
  impressions: number;
  isVerified?: boolean;
}

// Post Types
export interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    headline: string;
    profilePicture: string;
    isVerified?: boolean;
  };
  content: string;
  images?: string[];
  video?: string;
  postedAt: string;
  reactions: {
    like: number;
    celebrate: number;
    support: number;
    love: number;
    insightful: number;
    curious: number;
  };
  userReaction?: keyof Post['reactions'];
  commentCount: number;
  shareCount: number;
}

// Job Types
export interface Job {
  id: string;
  title: string;
  company: {
    id: string;
    name: string;
    logo: string;
  };
  location: string;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  postedDate: string;
  isEasyApply: boolean;
  experienceLevel: string;
  employmentType: string;
  applicants?: number;
}

// Connection Types
export interface Connection {
  id: string;
  name: string;
  headline: string;
  profilePicture: string;
  mutualConnections: number;
  isConnected: boolean;
}

// Notification Types
export interface Notification {
  id: string;
  type: 'mention' | 'reaction' | 'connection' | 'job' | 'message';
  actor?: {
    name: string;
    profilePicture: string;
  };
  content: string;
  timestamp: string;
  isRead: boolean;
  link: string;
}

// Message Types
export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participant: {
    id: string;
    name: string;
    profilePicture: string;
    isOnline: boolean;
  };
  lastMessage: Message;
  unreadCount: number;
  isPinned: boolean;
}

// Company Types
export interface Company {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  bannerImage?: string;
  followers: number;
  industry: string;
  size: string;
  founded: string;
  website: string;
  locations: string[];
}

// Game Types
export interface Game {
  id: string;
  name: string;
  description: string;
  icon: string;
  streak: number;
  isUnlocked: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  unlockedDate?: string;
}
