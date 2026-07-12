import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/layouts';
import { Loader } from '@/components/ui';
import { ROUTES } from '@/constants';

const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const PortfolioPage = lazy(() => import('@/pages/PortfolioPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function withSuspense(Page) {
  return (
    <Suspense fallback={<Loader fullScreen label="Loading page…" />}>
      <Page />
    </Suspense>
  );
}

/**
 * Application routes with lazy-loaded pages (code splitting).
 */
export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(HomePage) },
      { path: 'about', element: withSuspense(AboutPage) },
      { path: 'services', element: withSuspense(ServicesPage) },
      { path: 'portfolio', element: withSuspense(PortfolioPage) },
      { path: 'contact', element: withSuspense(ContactPage) },
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
]);

export default router;
