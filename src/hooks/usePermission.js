import { useAuth } from './useAuth.js';

export const usePermission = () => {
  const { hasPermission, hasAnyPermission, hasAllPermissions, user } = useAuth();
  
  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    userRole: user?.role,
    permissions: user?.permissions || [],
  };
};
