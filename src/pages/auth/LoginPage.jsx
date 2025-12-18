import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { Input } from '../../components/common/Input.jsx';
import { Button } from '../../components/common/Button.jsx';
import { STRINGS } from '../../constants/strings.js';
import { ROUTES } from '../../constants/routes.js';
import './LoginPage.css';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>{STRINGS.APP_TITLE}</h1>
          <p>{STRINGS.LOGIN_SUBTITLE}</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <Input
            label={STRINGS.EMAIL_LABEL}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={STRINGS.EMAIL_PLACEHOLDER}
            required
            disabled={loading}
          />

          <Input
            label={STRINGS.PASSWORD_LABEL}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={STRINGS.PASSWORD_PLACEHOLDER}
            required
            disabled={loading}
          />

          {error && <div className="login-error">{error}</div>}

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? STRINGS.LOGGING_IN : STRINGS.LOGIN_BUTTON}
          </Button>
        </form>

        <div className="login-demo-accounts">
          <p><strong>Demo Accounts:</strong></p>
          <ul>
            <li>Super Admin: alice@cmsadmin.com / password123</li>
            <li>Admin: bob@cmsadmin.com / password123</li>
            <li>Editor: carol@cmsadmin.com / password123</li>
            <li>Viewer: david@cmsadmin.com / password123</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
