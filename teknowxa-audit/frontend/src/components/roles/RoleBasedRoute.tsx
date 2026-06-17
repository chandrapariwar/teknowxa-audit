import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface RoleBasedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
  redirectTo?: string;
}

export default function RoleBasedRoute({
  children,
  allowedRoles,
  redirectTo = '/dashboard'
}: RoleBasedRouteProps) {
  const { user } = useAuth();

  // Get role from user object - assuming user has roles array
  // Option 1: Take first role as primary role
  const role = user?.roles?.[0] || 'VIEWER';

  // Alternative Option 2: If user has a single role property
  // const role = user?.role || 'VIEWER';

  // Alternative Option 3: If you need to check multiple roles
  // const hasAllowedRole = allowedRoles?.some(allowedRole =>
  //   user?.roles?.includes(allowedRole)
  // );

  if (!user) return <Navigate to="/login" />;

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={redirectTo} />;
  }

  return <>{children}</>;
}