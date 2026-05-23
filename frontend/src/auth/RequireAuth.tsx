import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { hasRole, roleHome, type Role } from './auth';
import { useAuth } from './AuthContext';

interface RequireAuthProps {
  roles?: Role[];
  children: ReactNode;
}

export function RequireAuth({ roles, children }: RequireAuthProps) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles && !hasRole(user, roles)) {
    return <Navigate to={roleHome[user.role]} replace />;
  }

  return children;
}

