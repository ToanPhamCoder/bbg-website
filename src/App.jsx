import { RouterProvider } from 'react-router-dom';
import { AppProvider } from '@/context';
import { ErrorBoundary } from '@/components/common';
import { router } from '@/routes';

function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <RouterProvider router={router} />
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
