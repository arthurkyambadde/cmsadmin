import { usePermission } from '../../hooks/usePermission.js';

export const PermissionGate = ({ 
  children, 
  permission, 
  anyPermissions, 
  allPermissions,
  fallback = null 
}) => {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermission();

  let hasAccess = true;

  if (permission) {
    hasAccess = hasPermission(permission);
  } else if (anyPermissions) {
    hasAccess = hasAnyPermission(anyPermissions);
  } else if (allPermissions) {
    hasAccess = hasAllPermissions(allPermissions);
  }

  if (!hasAccess) {
    return fallback;
  }

  return children;
};
