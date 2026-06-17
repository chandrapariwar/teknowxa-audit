import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export const usePermissions = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  
  const hasPermission = (permission: string): boolean => {
    return true;
  };
  
  const hasRole = (role: string): boolean => {
    const userRoles = user?.roles || [];
    return userRoles.includes(role);
  };
  
  return { hasPermission, hasRole };
};