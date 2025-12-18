import { Navigate } from 'react-router-dom';
import { usePermission } from '../../hooks/usePermission.js';
import { ROUTES } from '../../constants/routes.js';
import { STRINGS } from '../../constants/strings.js';

export const PermissionRoute = ({ children, permission, anyPermissions, allPermissions }) => {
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
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>{STRINGS.ERROR_PERMISSION_DENIED}</h2>
        <p>You do not have access to this page.</p>
        <button onClick={() => window.history.back()}>Go Back</button>
      </div>
    );
  }

  return children;
};
