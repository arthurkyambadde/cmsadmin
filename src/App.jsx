import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProtectedRoute } from './components/routing/ProtectedRoute.jsx';
import { PermissionRoute } from './components/routing/PermissionRoute.jsx';
import { Layout } from './components/layout/Layout.jsx';
import { LoginPage } from './pages/auth/LoginPage.jsx';
import { DashboardPage } from './pages/dashboard/DashboardPage.jsx';
import { ContentListPage } from './pages/content/ContentListPage.jsx';
import { ContentCreatePage } from './pages/content/ContentCreatePage.jsx';
import { ContentEditPage } from './pages/content/ContentEditPage.jsx';
import { UserListPage } from './pages/users/UserListPage.jsx';
import { UserFormPage } from './pages/users/UserFormPage.jsx';
import { RoleManagementPage } from './pages/roles/RoleManagementPage.jsx';
import { ROUTES } from './constants/routes.js';
import { PERMISSIONS } from './constants/permissions.js';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />

          {/* Protected routes */}
          <Route
            path={ROUTES.DASHBOARD}
            element={
              <ProtectedRoute>
                <Layout>
                  <DashboardPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Content routes */}
          <Route
            path={ROUTES.CONTENT_LIST}
            element={
              <ProtectedRoute>
                <PermissionRoute permission={PERMISSIONS.CONTENT_READ}>
                  <Layout>
                    <ContentListPage />
                  </Layout>
                </PermissionRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path={ROUTES.CONTENT_CREATE}
            element={
              <ProtectedRoute>
                <PermissionRoute permission={PERMISSIONS.CONTENT_CREATE}>
                  <Layout>
                    <ContentCreatePage />
                  </Layout>
                </PermissionRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path={ROUTES.CONTENT_EDIT}
            element={
              <ProtectedRoute>
                <PermissionRoute permission={PERMISSIONS.CONTENT_UPDATE}>
                  <Layout>
                    <ContentEditPage />
                  </Layout>
                </PermissionRoute>
              </ProtectedRoute>
            }
          />

          {/* User routes */}
          <Route
            path={ROUTES.USERS_LIST}
            element={
              <ProtectedRoute>
                <PermissionRoute permission={PERMISSIONS.USERS_READ}>
                  <Layout>
                    <UserListPage />
                  </Layout>
                </PermissionRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path={ROUTES.USER_CREATE}
            element={
              <ProtectedRoute>
                <PermissionRoute permission={PERMISSIONS.USERS_CREATE}>
                  <Layout>
                    <UserFormPage />
                  </Layout>
                </PermissionRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path={ROUTES.USER_EDIT}
            element={
              <ProtectedRoute>
                <PermissionRoute permission={PERMISSIONS.USERS_UPDATE}>
                  <Layout>
                    <UserFormPage />
                  </Layout>
                </PermissionRoute>
              </ProtectedRoute>
            }
          />

          {/* Role routes */}
          <Route
            path={ROUTES.ROLES_MANAGE}
            element={
              <ProtectedRoute>
                <PermissionRoute permission={PERMISSIONS.ROLES_MANAGE}>
                  <Layout>
                    <RoleManagementPage />
                  </Layout>
                </PermissionRoute>
              </ProtectedRoute>
            }
          />

          {/* Settings route (placeholder) */}
          <Route
            path={ROUTES.SETTINGS}
            element={
              <ProtectedRoute>
                <PermissionRoute permission={PERMISSIONS.SYSTEM_SETTINGS}>
                  <Layout>
                    <div style={{ padding: '2rem' }}>
                      <h1>Settings</h1>
                      <p>System settings page (placeholder)</p>
                    </div>
                  </Layout>
                </PermissionRoute>
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to dashboard */}
          <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
