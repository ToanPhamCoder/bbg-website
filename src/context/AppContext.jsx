import { useCallback, useMemo, useState } from 'react';
import { AppContext } from './appContextInstance';

export function AppProvider({ children }) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const openNav = useCallback(() => setIsNavOpen(true), []);
  const closeNav = useCallback(() => setIsNavOpen(false), []);
  const toggleNav = useCallback(() => setIsNavOpen((prev) => !prev), []);

  const value = useMemo(
    () => ({
      isNavOpen,
      openNav,
      closeNav,
      toggleNav,
      isLoading,
      setIsLoading,
    }),
    [isNavOpen, openNav, closeNav, toggleNav, isLoading]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export default AppProvider;
