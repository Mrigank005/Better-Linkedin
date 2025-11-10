import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTabs } from '@/hooks';
import { NAV_HEIGHT } from '@/utils/constants';
import type { Conversation, Message } from '@/types';

// Mock conversations
const mockConversations: Conversation[] = [
  {
    id: '1',
    participant: {
      id: '2',
      name: 'Sarah Johnson',
      profilePicture: 'https://i.pravatar.cc/150?img=9',
      isOnline: true,
    },
    lastMessage: {
      id: '1',
      senderId: '2',
      content: 'Thanks for connecting! Would love to chat about the project.',
      timestamp: '2024-01-15T14:30:00Z',
      isRead: false,
    },
    unreadCount: 2,
    isPinned: true,
  },
  {
    id: '2',
    participant: {
      id: '3',
      name: 'Michael Chen',
      profilePicture: 'https://i.pravatar.cc/150?img=12',
      isOnline: false,
    },
    lastMessage: {
      id: '2',
      senderId: '1',
      content: 'Sounds good, let me know when you are available.',
      timestamp: '2024-01-15T10:15:00Z',
      isRead: true,
    },
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: '3',
    participant: {
      id: '4',
      name: 'Emma Davis',
      profilePicture: 'https://i.pravatar.cc/150?img=16',
      isOnline: true,
    },
    lastMessage: {
      id: '3',
      senderId: '4',
      content: 'Great! I will send you the documents tomorrow.',
      timestamp: '2024-01-14T16:45:00Z',
      isRead: true,
    },
    unreadCount: 0,
    isPinned: false,
  },
];

const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '2',
    content: 'Hi! I saw your profile and thought we should connect.',
    timestamp: '2024-01-15T14:00:00Z',
    isRead: true,
  },
  {
    id: '2',
    senderId: '1',
    content: 'Hi Sarah! Thanks for reaching out. I would love to connect!',
    timestamp: '2024-01-15T14:15:00Z',
    isRead: true,
  },
  {
    id: '3',
    senderId: '2',
    content: 'Thanks for connecting! Would love to chat about the project.',
    timestamp: '2024-01-15T14:30:00Z',
    isRead: false,
  },
];

const MessagingPage: React.FC = () => {
  const [activeConversation, setActiveConversation] = useState<string>(mockConversations[0].id);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const { activeTab, setActiveTab } = useTabs<string>('all');

  const selectedConversation = mockConversations.find(c => c.id === activeConversation);

  const filteredConversations = mockConversations.filter(conv => {
    if (activeTab === 'focused') {
      return conv.unreadCount > 0 || conv.isPinned;
    }
    return true;
  }).filter(conv => {
    if (searchQuery) {
      return conv.participant.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      console.log('Sending message:', messageInput);
      setMessageInput('');
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    if (diffHours < 24) return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    if (diffDays < 7) return date.toLocaleDateString('en-US', { weekday: 'short' });
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      className="fixed left-0 right-0 bg-background-light dark:bg-background-dark"
      style={{ top: NAV_HEIGHT, bottom: 0 }}
    >
      <div className="h-full flex max-w-screen-xl mx-auto">
        {/* Left Pane - Conversation List */}
        <div className="w-[360px] flex-shrink-0 bg-white dark:bg-card-dark border-r border-gray-200 dark:border-gray-700 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-h2 font-bold mb-3">Messaging</h1>
            
            {/* Search Bar */}
            <input
              type="text"
              placeholder="Search messages"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 bg-background-light dark:bg-gray-700 rounded-button text-sm focus:outline-none focus:ring-2 focus:ring-linkedin-blue"
            />

            {/* Toggle: Focused / All */}
            <div className="flex gap-2 mt-3 p-1 bg-background-light dark:bg-gray-700 rounded-button">
              <button
                onClick={() => setActiveTab('focused')}
                className={`flex-1 px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  activeTab === 'focused'
                    ? 'bg-white dark:bg-card-dark text-linkedin-blue'
                    : 'text-text-secondary dark:text-text-secondary-dark'
                }`}
              >
                Focused
              </button>
              <button
                onClick={() => setActiveTab('all')}
                className={`flex-1 px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  activeTab === 'all'
                    ? 'bg-white dark:bg-card-dark text-linkedin-blue'
                    : 'text-text-secondary dark:text-text-secondary-dark'
                }`}
              >
                All
              </button>
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setActiveConversation(conversation.id)}
                className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-b border-gray-200 dark:border-gray-700 ${
                  activeConversation === conversation.id ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                }`}
              >
                {/* Avatar with online indicator */}
                <div className="relative flex-shrink-0">
                  <img
                    src={conversation.participant.profilePicture}
                    alt={conversation.participant.name}
                    className="w-12 h-12 rounded-full"
                  />
                  {conversation.participant.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-card-dark" />
                  )}
                </div>

                {/* Conversation Info */}
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className={`font-semibold text-sm truncate ${
                      conversation.unreadCount > 0 ? 'text-text-primary dark:text-text-primary-dark' : ''
                    }`}>
                      {conversation.participant.name}
                    </h3>
                    <span className="text-xs text-text-tertiary dark:text-text-tertiary-dark flex-shrink-0">
                      {formatTime(conversation.lastMessage.timestamp)}
                    </span>
                  </div>
                  <p className={`text-sm line-clamp-1 mt-1 ${
                    conversation.unreadCount > 0
                      ? 'font-semibold text-text-primary dark:text-text-primary-dark'
                      : 'text-text-secondary dark:text-text-secondary-dark'
                  }`}>
                    {conversation.lastMessage.content}
                  </p>
                </div>

                {/* Unread Badge */}
                {conversation.unreadCount > 0 && (
                  <div className="w-5 h-5 bg-linkedin-blue text-white rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">
                    {conversation.unreadCount}
                  </div>
                )}

                {/* Pin Indicator */}
                {conversation.isPinned && conversation.unreadCount === 0 && (
                  <span className="text-gray-400 text-sm flex-shrink-0">📌</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right Pane - Active Chat */}
        {selectedConversation && (
          <div className="flex-1 flex flex-col bg-white dark:bg-card-dark">
            {/* Conversation Header */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={selectedConversation.participant.profilePicture}
                    alt={selectedConversation.participant.name}
                    className="w-10 h-10 rounded-full"
                  />
                  {selectedConversation.participant.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-card-dark" />
                  )}
                </div>
                <div>
                  <h2 className="font-semibold text-base">{selectedConversation.participant.name}</h2>
                  <p className="text-xs text-text-secondary dark:text-text-secondary-dark">
                    {selectedConversation.participant.isOnline ? 'Active now' : 'Offline'}
                  </p>
                </div>
              </div>

              {/* Action Icons */}
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full" title="Voice call">
                  <span className="text-xl">📞</span>
                </button>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full" title="Video call">
                  <span className="text-xl">📹</span>
                </button>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full" title="More options">
                  <span className="text-xl">⋯</span>
                </button>
              </div>
            </div>

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col-reverse scrollbar-thin">
              {mockMessages.slice().reverse().map((message, index) => {
                const isOwnMessage = message.senderId === '1';
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${isOwnMessage ? 'items-end' : 'items-start'} flex flex-col`}>
                      <div
                        className={`px-4 py-2 rounded-2xl ${
                          isOwnMessage
                            ? 'bg-linkedin-blue text-white rounded-br-sm'
                            : 'bg-gray-100 dark:bg-gray-700 rounded-bl-sm'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <span className="text-xs text-text-tertiary dark:text-text-tertiary-dark mt-1">
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-end gap-2">
                {/* Message Input */}
                <div className="flex-1 flex items-center gap-2 bg-background-light dark:bg-gray-700 rounded-full px-4 py-2">
                  <textarea
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Write a message..."
                    className="flex-1 bg-transparent resize-none border-none focus:outline-none text-sm max-h-32"
                    rows={1}
                  />
                </div>

                {/* Icon Toolbar */}
                <div className="flex items-center gap-1">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full" title="Attach file">
                    <span className="text-xl">📎</span>
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full" title="GIF">
                    <span className="text-xl">😀</span>
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full" title="Schedule meeting">
                    <span className="text-xl">📅</span>
                  </button>
                </div>

                {/* Send Button */}
                <button
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim()}
                  className={`btn-primary px-6 ${!messageInput.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagingPage;
