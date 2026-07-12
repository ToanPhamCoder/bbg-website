import { Outlet } from 'react-router-dom';
import { Navbar, Footer } from '@/components/layout';
import { useScrollToTop } from '@/hooks';

/**
 * Global site shell — Navbar + page outlet + Footer.
 */
function MainLayout() {
  useScrollToTop();

  return (
    <div className="bg-surface-muted flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
