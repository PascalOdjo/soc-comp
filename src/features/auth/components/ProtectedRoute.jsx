import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/store/authStore';

export function RequireAuth({ children }) {
  const { session } = useAuth();
  const location = useLocation();
  if (!session) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children ?? <Outlet />;
}

export function RequireVerified({ children }) {
  const { session, isVerified } = useAuth();
  const location = useLocation();
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  if (!isVerified) {
    return (
      <Navigate
        to="/pending-verification"
        state={{ blocked: location.pathname }}
        replace
      />
    );
  }
  return children ?? <Outlet />;
}

export function RequireEntity({ entityType, children }) {
  const { session } = useAuth();
  if (session?.entityType !== entityType) {
    const home =
      session?.entityType === 'company' ? '/company/home' : '/society/home';
    return <Navigate to={home} replace />;
  }
  return children ?? <Outlet />;
}

export function GuestOnly({ children }) {
  const { session, isVerified } = useAuth();
  if (session && isVerified) {
    const home =
      session.entityType === 'company' ? '/company/home' : '/society/home';
    return <Navigate to={home} replace />;
  }
  if (session && !isVerified) {
    return <Navigate to="/pending-verification" replace />;
  }
  return children;
}
