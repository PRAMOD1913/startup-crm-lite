import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Lazy load components
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Leads = lazy(() => import('../pages/Leads'));
const Analytics = lazy(() => import('../pages/Analytics'));
const Profile = lazy(() => import('../pages/Profile'));
const NotFound = lazy(() => import('../pages/NotFound'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));

const PageLoader = () => (
  <div className="flex h-[80vh] items-center justify-center">
    <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
  </div>
);

// Protect routes that require authentication
const ProtectedRoute = () => {
  const { token, isLoading } = useAuth();
  
  if (isLoading) {
    return <PageLoader />;
  }

  // Redirect to login if no token is found
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  return <Outlet />;
};

// Redirect to dashboard if user is already authenticated and visits public route (login/register)
const PublicRoute = () => {
  const { token, isLoading } = useAuth();

  if (isLoading) {
    return <PageLoader />;
  }

  if (token) {
    return <Navigate to="/" replace />;
  }
  
  return <Outlet />;
};

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        
        {/* Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
