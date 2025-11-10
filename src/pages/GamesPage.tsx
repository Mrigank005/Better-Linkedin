import React from 'react';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import { motion } from 'framer-motion';

const games = [
  {
    id: '1',
    name: 'Queens',
    description: 'Crown each region in this spacial daily challenge',
    icon: '👑',
    streak: 0,
    bgColor: 'from-purple-500 to-pink-500',
  },
  {
    id: '2',
    name: 'Crossclimb',
    description: 'Unlock a trivia ladder. Complete the top rung to win',
    icon: '🪜',
    streak: 0,
    bgColor: 'from-blue-500 to-cyan-500',
  },
  {
    id: '3',
    name: 'Pinpoint',
    description: 'Guess the word that connects the category clues',
    icon: '🎯',
    streak: 0,
    bgColor: 'from-green-500 to-emerald-500',
  },
];

const achievements = [
  {
    id: '1',
    name: 'First Win',
    description: 'Win your first game',
    icon: '🏆',
    isUnlocked: false,
  },
  {
    id: '2',
    name: '7 Day Streak',
    description: 'Maintain a 7-day winning streak',
    icon: '🔥',
    isUnlocked: false,
  },
  {
    id: '3',
    name: 'Perfect Week',
    description: 'Win all games in a week',
    icon: '⭐',
    isUnlocked: false,
  },
];

const GamesPage: React.FC = () => {
  return (
    <ThreeColumnLayout
      mainContent={
        <div className="space-y-6">
          {/* Hero Section */}
          <div className="card p-8 text-center bg-gradient-to-br from-linkedin-blue to-linkedin-blue-light text-white">
            <h1 className="text-h1 font-bold mb-2">LinkedIn Games</h1>
            <p className="text-lg opacity-90">
              Play daily games and build your streak
            </p>
            <div className="mt-6 inline-flex items-center gap-4 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
              <div className="text-center">
                <div className="text-3xl font-bold">0</div>
                <div className="text-sm opacity-80">Current Streak</div>
              </div>
              <div className="w-px h-12 bg-white/30" />
              <div className="text-center">
                <div className="text-3xl font-bold">0</div>
                <div className="text-sm opacity-80">Best Streak</div>
              </div>
            </div>
          </div>

          {/* Games Grid */}
          <div>
            <h2 className="text-h2 font-bold mb-4">Today's Games</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {games.map((game, index) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card p-0 overflow-hidden cursor-pointer group hover:shadow-card-hover transition-all"
                >
                  <div className={`h-32 bg-gradient-to-br ${game.bgColor} flex items-center justify-center`}>
                    <span className="text-6xl group-hover:scale-110 transition-transform">
                      {game.icon}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-h3 font-bold">{game.name}</h3>
                      {game.streak > 0 && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full text-xs font-semibold">
                          <span>🔥</span>
                          <span>{game.streak}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-text-secondary dark:text-text-secondary-dark mb-4">
                      {game.description}
                    </p>
                    <button className="btn-primary w-full">
                      Play Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <div>
            <h2 className="text-h2 font-bold mb-4">Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`card p-6 ${
                    achievement.isUnlocked
                      ? 'bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20'
                      : 'opacity-60'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-5xl mb-3 ${!achievement.isUnlocked && 'grayscale'}`}>
                      {achievement.icon}
                    </div>
                    <h3 className="font-bold text-base mb-1">{achievement.name}</h3>
                    <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                      {achievement.description}
                    </p>
                    {achievement.isUnlocked && (
                      <div className="mt-3 text-xs text-green-600 dark:text-green-400 font-semibold">
                        ✓ Unlocked
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard Preview */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-h2 font-bold">Leaderboard</h2>
              <button className="text-sm text-linkedin-blue hover:underline">
                View All
              </button>
            </div>
            <div className="space-y-3">
              {[1, 2, 3].map((rank) => (
                <div key={rank} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                    rank === 2 ? 'bg-gray-300 text-gray-900' :
                    'bg-orange-400 text-orange-900'
                  }`}>
                    {rank}
                  </div>
                  <img
                    src={`https://i.pravatar.cc/150?img=${rank + 40}`}
                    alt="Player"
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-sm">Player {rank}</div>
                    <div className="text-xs text-text-secondary dark:text-text-secondary-dark">
                      {100 - rank * 10} points
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-linkedin-blue">
                    🔥 {30 - rank * 5}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
};

export default GamesPage;
