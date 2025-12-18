import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { mockContentApi } from '../../mocks/mockContentApi.js';
import { mockUserApi } from '../../mocks/mockUserApi.js';
import { Button } from '../../components/common/Button.jsx';
import { PermissionGate } from '../../components/common/PermissionGate.jsx';
import { STRINGS } from '../../constants/strings.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { ROUTES } from '../../constants/routes.js';
import { CONTENT_STATUS } from '../../mocks/mockData.js';
import './DashboardPage.css';

export const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalContent: 0,
    published: 0,
    drafts: 0,
    totalUsers: 0,
  });
  const [recentContent, setRecentContent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch content stats
        const content = await mockContentApi.getAll();
        const published = content.filter(c => c.status === CONTENT_STATUS.PUBLISHED).length;
        const drafts = content.filter(c => c.status === CONTENT_STATUS.DRAFT).length;
        
        // Fetch user stats (if has permission)
        let totalUsers = 0;
        try {
          const users = await mockUserApi.getAll();
          totalUsers = users.length;
        } catch (err) {
          // User doesn't have permission to view users
        }

        setStats({
          totalContent: content.length,
          published,
          drafts,
          totalUsers,
        });

        setRecentContent(content.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="dashboard-loading">{STRINGS.LOADING}</div>;
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>{STRINGS.DASHBOARD_TITLE}</h1>
        <p>{STRINGS.DASHBOARD_WELCOME}, {user?.name}!</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalContent}</div>
            <div className="stat-label">{STRINGS.STATS_TOTAL_CONTENT}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-value">{stats.published}</div>
            <div className="stat-label">{STRINGS.STATS_PUBLISHED}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <div className="stat-value">{stats.drafts}</div>
            <div className="stat-label">{STRINGS.STATS_DRAFTS}</div>
          </div>
        </div>

        <PermissionGate permission={PERMISSIONS.USERS_READ}>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalUsers}</div>
              <div className="stat-label">{STRINGS.STATS_USERS}</div>
            </div>
          </div>
        </PermissionGate>
      </div>

      <div className="dashboard-actions">
        <h2>{STRINGS.QUICK_ACTIONS}</h2>
        <div className="action-buttons">
          <PermissionGate permission={PERMISSIONS.CONTENT_CREATE}>
            <Button onClick={() => navigate(ROUTES.CONTENT_CREATE)}>
              {STRINGS.CONTENT_CREATE}
            </Button>
          </PermissionGate>
          
          <PermissionGate permission={PERMISSIONS.USERS_CREATE}>
            <Button variant="secondary" onClick={() => navigate(ROUTES.USER_CREATE)}>
              {STRINGS.USER_CREATE}
            </Button>
          </PermissionGate>
          
          <Button variant="secondary" onClick={() => navigate(ROUTES.CONTENT_LIST)}>
            {STRINGS.NAV_CONTENT}
          </Button>
        </div>
      </div>

      <div className="dashboard-recent">
        <h2>{STRINGS.RECENT_CONTENT}</h2>
        <div className="recent-content-list">
          {recentContent.map((content) => (
            <div key={content.id} className="recent-content-item">
              <div className="recent-content-title">{content.title}</div>
              <div className="recent-content-meta">
                <span>{content.author?.name}</span>
                <span>•</span>
                <span>{new Date(content.updatedAt).toLocaleDateString()}</span>
                <span>•</span>
                <span className={`status-${content.status}`}>{content.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
