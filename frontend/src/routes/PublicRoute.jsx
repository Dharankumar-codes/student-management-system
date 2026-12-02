import { Navigate, Outlet } from 'react-router-dom';
import { PageLoader } from '../components/common/Spinner.jsx';
import { useAuth } from '../hooks/useAuth.js';

export const PublicRoute = () => {
  const { isAuthenticated, initializing } = useAuth();

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <PageLoader message="Loading..." />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
