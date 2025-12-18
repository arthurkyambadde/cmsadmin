import { STRINGS } from '../../constants/strings.js';
import { ROLES, ROLE_NAMES, ROLE_PERMISSIONS, PERMISSIONS } from '../../constants/permissions.js';
import { Badge } from '../../components/common/Badge.jsx';
import './RoleManagementPage.css';

export const RoleManagementPage = () => {
  const permissionGroups = {
    'Content Permissions': [
      PERMISSIONS.CONTENT_CREATE,
      PERMISSIONS.CONTENT_READ,
      PERMISSIONS.CONTENT_UPDATE,
      PERMISSIONS.CONTENT_DELETE,
      PERMISSIONS.CONTENT_PUBLISH,
      PERMISSIONS.CONTENT_ARCHIVE,
    ],
    'User Permissions': [
      PERMISSIONS.USERS_CREATE,
      PERMISSIONS.USERS_READ,
      PERMISSIONS.USERS_UPDATE,
      PERMISSIONS.USERS_DELETE,
    ],
    'System Permissions': [
      PERMISSIONS.ROLES_MANAGE,
      PERMISSIONS.SYSTEM_SETTINGS,
    ],
  };

  const formatPermissionName = (permission) => {
    return permission
      .split('.')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getRoleBadgeVariant = (role) => {
    switch (role) {
      case ROLES.SUPER_ADMIN:
        return 'danger';
      case ROLES.ADMIN:
        return 'warning';
      case ROLES.EDITOR:
        return 'info';
      case ROLES.VIEWER:
        return 'default';
      default:
        return 'default';
    }
  };

  return (
    <div className="role-management-page">
      <div className="page-header">
        <h1>{STRINGS.ROLES_TITLE}</h1>
        <p>View and understand the permission structure for each role in the system.</p>
      </div>

      <div className="roles-grid">
        {Object.values(ROLES).map((role) => (
          <div key={role} className="role-card">
            <div className="role-card-header">
              <Badge variant={getRoleBadgeVariant(role)} size="large">
                {ROLE_NAMES[role]}
              </Badge>
              <span className="permission-count">
                {ROLE_PERMISSIONS[role].length} permissions
              </span>
            </div>

            <div className="role-card-body">
              {Object.entries(permissionGroups).map(([groupName, permissions]) => {
                const rolePermissions = ROLE_PERMISSIONS[role];
                const groupPerms = permissions.filter(p => rolePermissions.includes(p));

                if (groupPerms.length === 0) return null;

                return (
                  <div key={groupName} className="permission-group">
                    <h4>{groupName}</h4>
                    <ul className="permission-list">
                      {groupPerms.map((permission) => (
                        <li key={permission} className="permission-item">
                          <span className="permission-check">✓</span>
                          {formatPermissionName(permission)}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="permission-matrix">
        <h2>Permission Matrix</h2>
        <div className="matrix-table-container">
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Permission</th>
                <th>{ROLE_NAMES[ROLES.SUPER_ADMIN]}</th>
                <th>{ROLE_NAMES[ROLES.ADMIN]}</th>
                <th>{ROLE_NAMES[ROLES.EDITOR]}</th>
                <th>{ROLE_NAMES[ROLES.VIEWER]}</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(permissionGroups).map(([groupName, permissions]) => (
                <>
                  <tr key={groupName} className="group-header">
                    <td colSpan={5}><strong>{groupName}</strong></td>
                  </tr>
                  {permissions.map((permission) => (
                    <tr key={permission}>
                      <td>{formatPermissionName(permission)}</td>
                      {Object.values(ROLES).map((role) => (
                        <td key={role} className="matrix-cell">
                          {ROLE_PERMISSIONS[role].includes(permission) ? (
                            <span className="has-permission">✓</span>
                          ) : (
                            <span className="no-permission">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
