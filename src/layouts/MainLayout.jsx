import { Outlet } from 'react-router-dom';
import { Navbar, Footer, ServiceMarquee } from '@/components/layout';
import { useScrollToTop } from '@/hooks';

/**
 * Global site shell — Navbar + marquee + page outlet + Footer.
 */
function MainLayout() {
  useScrollToTop();

  return (
    <div className="bg-background flex min-h-screen flex-col">
      <Navbar />
      <ServiceMarquee />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
