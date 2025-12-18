# CMS Admin Web Application

A modern, secure, and scalable **Content Management System Admin Interface** built with React, featuring comprehensive **Role-Based Access Control (RBAC)** and a premium glassmorphism design.

![CMS Admin](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge&logo=vite)

## 🎯 Features

### Core Functionality
- ✅ **Role-Based Access Control (RBAC)** - 4 distinct roles with granular permissions
- ✅ **Content Management** - Create, edit, publish, and archive content
- ✅ **User Management** - Manage users and assign roles
- ✅ **Version Control** - Track content versions and changes
- ✅ **Permission Matrix** - Visual permission overview
- ✅ **Mock Backend** - Fully functional without a real backend

### Security & Architecture
- 🔐 **Permission Enforcement** - UI-level permission checking
- 🔐 **Protected Routes** - Route-level access control
- 🔐 **Simulated Authentication** - JWT-style token management
- 🔐 **LocalStorage Persistence** - Data persists across sessions
- 🎨 **Modern Design System** - Glassmorphism with dark mode
- 📱 **Responsive Layout** - Works on all screen sizes

## 👥 User Roles

| Role | Description | Key Permissions |
|------|-------------|-----------------|
| **Super Admin** | Full system access | All permissions including user deletion and role management |
| **Admin** | Limited administrative access | Manage content and users (cannot modify Super Admins) |
| **Editor** | Content creator/editor | Create and edit content (cannot publish) |
| **Viewer** | Read-only access | View published content only |

## 🚀 Quick Start

### Prerequisites
- Node.js 20.19+ or 22.12+ (required by Vite 7)
- npm 10+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Demo Accounts

Use these credentials to test different roles:

```
Super Admin: alice@cmsadmin.com / password123
Admin:       bob@cmsadmin.com / password123
Editor:      carol@cmsadmin.com / password123
Viewer:      david@cmsadmin.com / password123
```

## 📁 Project Structure

```
cmsadmin/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Table.jsx
│   │   │   └── PermissionGate.jsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Layout.jsx
│   │   └── routing/         # Route protection
│   │       ├── ProtectedRoute.jsx
│   │       └── PermissionRoute.jsx
│   ├── constants/           # All static strings and configs
│   │   ├── strings.js       # UI text (no inline strings!)
│   │   ├── permissions.js   # Permission definitions
│   │   └── routes.js        # Route paths
│   ├── context/             # React Context
│   │   └── AuthContext.jsx  # Authentication state
│   ├── hooks/               # Custom hooks
│   │   ├── useAuth.js
│   │   └── usePermission.js
│   ├── mocks/               # Mock backend services
│   │   ├── mockData.js      # Sample data
│   │   ├── mockAuthApi.js   # Auth simulation
│   │   ├── mockContentApi.js
│   │   └── mockUserApi.js
│   ├── pages/               # Page components
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── content/
│   │   ├── users/
│   │   └── roles/
│   ├── utils/               # Utility functions
│   │   └── localStorage.js
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── package.json
└── README.md
```

## 🎨 Design System

### Color Palette
- **Primary**: Indigo gradient (#6366f1 → #4f46e5)
- **Secondary**: Purple (#8b5cf6)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)

### Key Features
- **Glassmorphism** - Frosted glass effect with backdrop blur
- **Dark Mode** - Modern dark theme with gradient backgrounds
- **Smooth Animations** - Micro-interactions and transitions
- **Responsive Grid** - Adaptive layouts for all screens

## 🔐 Permission System

### Permission Structure

Permissions follow a `resource.action` pattern:

```javascript
// Content Permissions
content.create
content.read
content.update
content.delete
content.publish
content.archive

// User Permissions
users.create
users.read
users.update
users.delete

// System Permissions
roles.manage
system.settings
```

### Permission Checking

```jsx
// In components
import { PermissionGate } from './components/common/PermissionGate';
import { PERMISSIONS } from './constants/permissions';

<PermissionGate permission={PERMISSIONS.CONTENT_CREATE}>
  <Button>Create Content</Button>
</PermissionGate>

// In hooks
import { usePermission } from './hooks/usePermission';

const { hasPermission } = usePermission();
if (hasPermission(PERMISSIONS.CONTENT_PUBLISH)) {
  // Show publish button
}
```

## 📊 Mock Data

The application uses localStorage to persist data across sessions. All mock APIs simulate realistic delays and permission validation.

### Data Initialization
- **5 Users** - One for each role + extra editor
- **6 Content Items** - Mix of published, draft, and archived
- **Automatic Persistence** - Changes saved to localStorage

### Reset Data
Clear your browser's localStorage to reset to initial mock data.

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Code Standards

- ✅ **No inline strings** - All text in `constants/strings.js`
- ✅ **Functional components** - Modern React hooks
- ✅ **Permission checks** - Never trust the UI alone
- ✅ **Meaningful names** - Clear, descriptive naming
- ✅ **Small modules** - Focused, single-responsibility files

## 🔄 Connecting to Real Backend

To connect this frontend to a real backend:

1. Replace mock APIs in `src/mocks/` with real API calls
2. Update `src/utils/localStorage.js` to use real auth tokens
3. Implement actual JWT verification
4. Add API base URL to environment variables
5. Update `AuthContext` to use real authentication

Example:

```javascript
// Replace mockAuthApi.login with:
const login = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
};
```

## 📈 Future Enhancements

- [ ] TypeScript migration
- [ ] Real-time updates with WebSockets
- [ ] Advanced content editor (WYSIWYG)
- [ ] File upload and media management
- [ ] Activity logs and audit trail
- [ ] Email notifications
- [ ] Two-factor authentication
- [ ] API documentation with Swagger

## 🤝 Contributing

This is a demonstration project showcasing best practices for:
- Role-based access control
- Clean architecture
- Modern React patterns
- Premium UI/UX design

## 📄 License

MIT License - feel free to use this as a template for your own projects!

## 🙏 Acknowledgments

Built with modern web technologies:
- React 18+
- React Router 6
- Vite 7
- Modern CSS with CSS Variables

---

**Note**: This is a frontend-only demonstration with mocked backend services. For production use, implement a secure backend API with proper authentication and authorization.
