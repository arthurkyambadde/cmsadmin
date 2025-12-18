// Route path constants
export const ROUTES = {
  // Public routes
  LOGIN: '/login',
  
  // Protected routes
  DASHBOARD: '/',
  
  // Content routes
  CONTENT_LIST: '/content',
  CONTENT_CREATE: '/content/create',
  CONTENT_EDIT: '/content/edit/:id',
  
  // User routes
  USERS_LIST: '/users',
  USER_CREATE: '/users/create',
  USER_EDIT: '/users/edit/:id',
  
  // Role routes
  ROLES_MANAGE: '/roles',
  
  // Settings
  SETTINGS: '/settings',
};

// Helper to build dynamic routes
export const buildRoute = {
  contentEdit: (id) => `/content/edit/${id}`,
  userEdit: (id) => `/users/edit/${id}`,
};
