import { NavLink } from 'react-router-dom';
import { ROUTES } from '../../constants/routes.js';
import { STRINGS } from '../../constants/strings.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { PermissionGate } from '../common/PermissionGate.jsx';
import './Sidebar.css';

export const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <NavLink to={ROUTES.DASHBOARD} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <span className="nav-icon">📊</span>
          <span className="nav-text">{STRINGS.NAV_DASHBOARD}</span>
        </NavLink>

        <PermissionGate permission={PERMISSIONS.CONTENT_READ}>
          <NavLink to={ROUTES.CONTENT_LIST} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span className="nav-icon">📝</span>
            <span className="nav-text">{STRINGS.NAV_CONTENT}</span>
          </NavLink>
        </PermissionGate>

        <PermissionGate permission={PERMISSIONS.USERS_READ}>
          <NavLink to={ROUTES.USERS_LIST} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span className="nav-icon">👥</span>
            <span className="nav-text">{STRINGS.NAV_USERS}</span>
          </NavLink>
        </PermissionGate>

        <PermissionGate permission={PERMISSIONS.ROLES_MANAGE}>
          <NavLink to={ROUTES.ROLES_MANAGE} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span className="nav-icon">🔐</span>
            <span className="nav-text">{STRINGS.NAV_ROLES}</span>
          </NavLink>
        </PermissionGate>

        <PermissionGate permission={PERMISSIONS.SYSTEM_SETTINGS}>
          <NavLink to={ROUTES.SETTINGS} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span className="nav-icon">⚙️</span>
            <span className="nav-text">{STRINGS.NAV_SETTINGS}</span>
          </NavLink>
        </PermissionGate>
      </nav>
    </aside>
  );
};
