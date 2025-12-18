import { useAuth } from '../../hooks/useAuth.js';
import { STRINGS } from '../../constants/strings.js';
import { ROLE_NAMES } from '../../constants/permissions.js';
import './Header.css';

export const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <h1>{STRINGS.APP_TITLE}</h1>
        </div>
        
        <div className="header-user">
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">{ROLE_NAMES[user?.role]}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            {STRINGS.LOGOUT_BUTTON}
          </button>
        </div>
      </div>
    </header>
  );
};
