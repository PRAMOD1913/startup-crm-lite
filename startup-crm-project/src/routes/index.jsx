import React, { Suspense, lazy } from 'react'; // Import React, Suspense for loading states, and lazy for code splitting
import { Routes, Route } from 'react-router-dom'; // Import React Router components for route definitions
import { Loader2 } from 'lucide-react'; // Import a spinner icon for the loading fallback

// Lazy load the Dashboard page component to improve initial bundle size
const Dashboard = lazy(() => import('../pages/Dashboard'));

// Lazy load the Leads page component
const Leads = lazy(() => import('../pages/Leads'));

// Lazy load the Analytics page component
const Analytics = lazy(() => import('../pages/Analytics'));

// Lazy load the NotFound page component for unknown routes
const NotFound = lazy(() => import('../pages/NotFound'));

// Define a fallback component to show while lazy-loaded components are fetching
const PageLoader = () => (
  // Flex container to center the loading spinner on the page
  <div className="flex h-[80vh] items-center justify-center">
    {/* Animated spinner icon with Tailwind CSS styling */}
    <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
  </div>
);

// Define and export the main AppRoutes component
export default function AppRoutes() {
  // Return the JSX containing the route definitions
  return (
    // Wrap Routes in Suspense, providing the fallback UI during chunk loading
    <Suspense fallback={<PageLoader />}>
      {/* Container for all application routes */}
      <Routes>
        {/* Route for the root path (Dashboard) */}
        <Route path="/" element={<Dashboard />} />
        
        {/* Route for the Lead Management path */}
        <Route path="/leads" element={<Leads />} />
        
        {/* Route for the Analytics path */}
        <Route path="/analytics" element={<Analytics />} />
        
        {/* Catch-all route for any undefined paths, displaying the 404 page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
