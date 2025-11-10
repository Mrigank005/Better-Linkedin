import { useState, useEffect, RefObject } from 'react';

interface UseStickySidebarOptions {
  offsetTop?: number;
  offsetBottom?: number;
}

export const useStickySidebar = (
  ref: RefObject<HTMLElement>,
  options: UseStickySidebarOptions = {}
) => {
  const { offsetTop = 72, offsetBottom = 16 } = options;
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const elementHeight = element.offsetHeight;

      // Check if element should be sticky
      const shouldBeSticky = 
        rect.top <= offsetTop && 
        elementHeight + offsetTop + offsetBottom <= viewportHeight;

      setIsSticky(shouldBeSticky);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [ref, offsetTop, offsetBottom]);

  return isSticky;
};
