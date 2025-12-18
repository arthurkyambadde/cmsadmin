import { MOCK_USERS } from './mockData.js';
import { authStorage, dataStorage } from '../utils/localStorage.js';
import { getPermissionsForRole } from '../constants/permissions.js';

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Generate a simple token (in real app, this would be JWT)
const generateToken = (user) => {
  return btoa(JSON.stringify({ userId: user.id, email: user.email, timestamp: Date.now() }));
};

// Mock Authentication API
export const mockAuthApi = {
  // Login
  login: async (email, password) => {
    await delay();
    
    // Initialize users in localStorage if not exists
    let users = dataStorage.getUsers();
    if (!users) {
      users = MOCK_USERS;
      dataStorage.setUsers(users);
    }
    
    // Find user
    const user = users.find(u => u.email === email);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    if (user.password !== password) {
      throw new Error('Invalid password');
    }
    
    if (user.status !== 'active') {
      throw new Error('User account is inactive');
    }
    
    // Generate token
    const token = generateToken(user);
    
    // Store auth data
    authStorage.setToken(token);
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    const userWithPermissions = {
      ...userWithoutPassword,
      permissions: getPermissionsForRole(user.role),
    };
    
    authStorage.setCurrentUser(userWithoutPassword);
    
    return {
      user: userWithPermissions,
      token,
    };
  },
  
  // Logout
  logout: async () => {
    await delay(200);
    authStorage.clearAuth();
    return { success: true };
  },
  
  // Get current user
  getCurrentUser: async () => {
    await delay(200);
    
    const token = authStorage.getToken();
    if (!token) {
      throw new Error('Not authenticated');
    }
    
    const currentUser = authStorage.getCurrentUser();
    if (!currentUser) {
      throw new Error('User not found');
    }
    
    // Add permissions
    const userWithPermissions = {
      ...currentUser,
      permissions: getPermissionsForRole(currentUser.role),
    };
    
    return userWithPermissions;
  },
  
  // Verify token (simulated)
  verifyToken: async (token) => {
    await delay(100);
    
    if (!token) {
      return false;
    }
    
    try {
      const decoded = JSON.parse(atob(token));
      // Check if token is not too old (24 hours)
      const tokenAge = Date.now() - decoded.timestamp;
      const maxAge = 24 * 60 * 60 * 1000; // 24 hours
      return tokenAge < maxAge;
    } catch (error) {
      return false;
    }
  },
};
