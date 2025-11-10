import { useState, useEffect, useCallback, RefObject } from 'react';

interface UseInfiniteScrollOptions {
  threshold?: number;
  hasMore: boolean;
  loading: boolean;
}

export const useInfiniteScroll = (
  ref: RefObject<HTMLElement>,
  onLoadMore: () => void,
  options: UseInfiniteScrollOptions
) => {
  const { threshold = 200, hasMore, loading } = options;
  const [isFetching, setIsFetching] = useState(false);

  const handleScroll = useCallback(() => {
    const element = ref.current;
    if (!element || loading || !hasMore || isFetching) return;

    const { scrollTop, scrollHeight, clientHeight } = element;
    const distanceFromBottom = scrollHeight - (scrollTop + clientHeight);

    if (distanceFromBottom < threshold) {
      setIsFetching(true);
      onLoadMore();
    }
  }, [ref, loading, hasMore, isFetching, threshold, onLoadMore]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      element.removeEventListener('scroll', handleScroll);
    };
  }, [ref, handleScroll]);

  useEffect(() => {
    if (loading) {
      setIsFetching(false);
    }
  }, [loading]);

  return { isFetching };
};
