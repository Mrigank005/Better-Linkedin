import React, { useRef } from 'react';
import { useStickySidebar } from '@/hooks';
import { STICKY_OFFSET } from '@/utils/constants';

interface StickyRightColumnProps {
  children: React.ReactNode;
}

const StickyRightColumn: React.FC<StickyRightColumnProps> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  useStickySidebar(ref, { offsetTop: STICKY_OFFSET });

  return (
    <aside 
      ref={ref}
      className="hidden xl:block w-80 flex-shrink-0"
      style={{
        position: 'sticky',
        top: STICKY_OFFSET,
        maxHeight: `calc(100vh - ${STICKY_OFFSET + 16}px)`,
        overflowY: 'auto',
      }}
    >
      <div className="space-y-4 scrollbar-thin">
        {children}
      </div>
    </aside>
  );
};

export default StickyRightColumn;
