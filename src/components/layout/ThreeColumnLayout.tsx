import React from 'react';
import { NAV_HEIGHT } from '@/utils/constants';

interface ThreeColumnLayoutProps {
  leftColumn?: React.ReactNode;
  mainContent: React.ReactNode;
  rightColumn?: React.ReactNode;
}

const ThreeColumnLayout: React.FC<ThreeColumnLayoutProps> = ({
  leftColumn,
  mainContent,
  rightColumn,
}) => {
  return (
    <div 
      className="max-w-container mx-auto px-4 py-6"
      style={{ paddingTop: NAV_HEIGHT + 24 }}
    >
      <div className="flex gap-6">
        {/* Left Column */}
        {leftColumn && leftColumn}

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {mainContent}
        </main>

        {/* Right Column */}
        {rightColumn && rightColumn}
      </div>
    </div>
  );
};

export default ThreeColumnLayout;
