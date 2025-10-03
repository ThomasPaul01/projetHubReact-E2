import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastProvider } from './components/ToastProvider';
import './components/ToastProvider.css';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import routes from './constants/routes';
import User from './pages/User.tsx'
import Home from './pages/Home.tsx'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
    },
  },
})

import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    path: routes.home,
    element: <Home />, 
  },
  {
    path: routes.user,
    element: <User />, 
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ToastProvider>
  </StrictMode>,
)
