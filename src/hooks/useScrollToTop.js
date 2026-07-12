import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTop } from '@/utils';

/**
 * Scrolls to top on every route change.
 */
export function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop('auto');
  }, [pathname]);
}

export default useScrollToTop;
