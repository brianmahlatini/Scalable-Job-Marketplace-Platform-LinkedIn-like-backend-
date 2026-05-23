import { Navigate } from 'react-router-dom';
import { roleHome } from '../auth/auth';
import { useAuth } from '../auth/AuthContext';

export function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? roleHome[user.role] : '/login'} replace />;
}

