import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Post } from '@/types';
import { REACTION_TYPES } from '@/utils/constants';

interface PostCardProps {
  post: Post;
  onLike?: (postId: string, reactionType: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment, onShare }) => {
  const [showReactions, setShowReactions] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const totalReactions = Object.values(post.reactions).reduce((a, b) => a + b, 0);

  const handleReaction = (reactionKey: string) => {
    onLike?.(post.id, reactionKey);
    setShowReactions(false);
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;
    return date.toLocaleDateString();
  };

  return (
    <article className="card p-0 overflow-hidden">
      {/* Post Header */}
      <div className="p-4 flex items-start gap-3">
        <img
          src={post.author.profilePicture}
          alt={post.author.name}
          className="w-12 h-12 rounded-full"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-sm hover:underline cursor-pointer">
              {post.author.name}
            </h3>
            {post.author.isVerified && (
              <span className="text-linkedin-blue">✓</span>
            )}
          </div>
          <p className="text-xs text-text-secondary dark:text-text-secondary-dark line-clamp-1">
            {post.author.headline}
          </p>
          <p className="text-xs text-text-tertiary dark:text-text-tertiary-dark">
            {formatTime(post.postedAt)}
          </p>
        </div>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
          <span className="text-gray-500">•••</span>
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-sm whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Post Images */}
      {post.images && post.images.length > 0 && (
        <div className="grid grid-cols-2 gap-1">
          {post.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt=""
              className="w-full h-64 object-cover"
            />
          ))}
        </div>
      )}

      {/* Reaction Summary */}
      {totalReactions > 0 && (
        <div className="px-4 py-2 flex items-center justify-between text-xs text-text-secondary dark:text-text-secondary-dark">
          <div className="flex items-center gap-1">
            <span>{totalReactions} reactions</span>
          </div>
          <div className="flex items-center gap-3">
            {post.commentCount > 0 && <span>{post.commentCount} comments</span>}
            {post.shareCount > 0 && <span>{post.shareCount} shares</span>}
          </div>
        </div>
      )}

      {/* Reaction Bar */}
      <div className="border-t border-gray-200 dark:border-gray-700 px-2 py-1 flex items-center gap-1">
        {/* Like Button with Reactions */}
        <div
          className="relative flex-1"
          onMouseEnter={() => setShowReactions(true)}
          onMouseLeave={() => setShowReactions(false)}
        >
          <button
            onClick={() => handleReaction('like')}
            className={`w-full px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm font-medium transition-all ${
              post.userReaction
                ? 'text-linkedin-blue'
                : 'text-text-secondary dark:text-text-secondary-dark'
            }`}
          >
            👍 Like
          </button>

          {/* Reaction Picker */}
          <AnimatePresence>
            {showReactions && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-full left-0 mb-2 bg-white dark:bg-card-dark rounded-full shadow-card-hover p-2 flex gap-1"
              >
                {REACTION_TYPES.map((reaction) => (
                  <button
                    key={reaction.key}
                    onClick={() => handleReaction(reaction.key)}
                    className="w-10 h-10 flex items-center justify-center hover:scale-125 transition-transform"
                    title={reaction.label}
                  >
                    <span className="text-2xl">{reaction.icon}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Comment Button */}
        <button
          onClick={() => {
            setShowComments(!showComments);
            onComment?.(post.id);
          }}
          className="flex-1 px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm font-medium text-text-secondary dark:text-text-secondary-dark transition-all"
        >
          💬 Comment
        </button>

        {/* Share Button */}
        <button
          onClick={() => onShare?.(post.id)}
          className="flex-1 px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm font-medium text-text-secondary dark:text-text-secondary-dark transition-all"
        >
          🔄 Share
        </button>
      </div>

      {/* Comments Section */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-200 dark:border-gray-700 p-4 overflow-hidden"
          >
            <div className="flex gap-2">
              <img
                src="https://i.pravatar.cc/150?img=1"
                alt="You"
                className="w-8 h-8 rounded-full"
              />
              <input
                type="text"
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-linkedin-blue"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

export default PostCard;
