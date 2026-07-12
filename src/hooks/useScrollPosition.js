import { useEffect, useState } from 'react';

/**
 * Tracks document scroll position.
 */
export function useScrollPosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      setPosition({ x: window.scrollX, y: window.scrollY });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return position;
}

export default useScrollPosition;
