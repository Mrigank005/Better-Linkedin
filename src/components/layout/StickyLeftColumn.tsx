import React, { useRef } from 'react';
import { useStickySidebar } from '@/hooks';
import { STICKY_OFFSET } from '@/utils/constants';

interface StickyLeftColumnProps {
  children: React.ReactNode;
}

const StickyLeftColumn: React.FC<StickyLeftColumnProps> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  useStickySidebar(ref, { offsetTop: STICKY_OFFSET });

  return (
    <aside 
      ref={ref}
      className="hidden lg:block w-64 flex-shrink-0"
      style={{
        position: 'sticky',
        top: STICKY_OFFSET,
        maxHeight: `calc(100vh - ${STICKY_OFFSET + 16}px)`,
        overflowY: 'auto',
      }}
    >
      <div className="space-y-4">
        {children}
      </div>
    </aside>
  );
};

export default StickyLeftColumn;
