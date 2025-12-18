import { MOCK_USERS } from './mockData.js';
import { dataStorage, authStorage } from '../utils/localStorage.js';
import { PERMISSIONS, roleHasPermission, ROLES } from '../constants/permissions.js';

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Check if user has permission
const checkPermission = (permission) => {
  const currentUser = authStorage.getCurrentUser();
  if (!currentUser) {
    throw new Error('Not authenticated');
  }
  
  if (!roleHasPermission(currentUser.role, permission)) {
    throw new Error('Permission denied');
  }
  
  return currentUser;
};

// Generate unique ID
const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

// Mock User API
export const mockUserApi = {
  // Get all users
  getAll: async (filters = {}) => {
    await delay();
    checkPermission(PERMISSIONS.USERS_READ);
    
    let users = dataStorage.getUsers();
    if (!users) {
      users = MOCK_USERS;
      dataStorage.setUsers(users);
    }
    
    // Apply filters
    let filtered = [...users];
    
    if (filters.role) {
      filtered = filtered.filter(user => user.role === filters.role);
    }
    
    if (filters.status) {
      filtered = filtered.filter(user => user.status === filters.status);
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(user => 
        user.name.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower)
      );
    }
    
    // Remove passwords from response
    return filtered.map(({ password, ...user }) => user);
  },
  
  // Get user by ID
  getById: async (id) => {
    await delay();
    checkPermission(PERMISSIONS.USERS_READ);
    
    const users = dataStorage.getUsers() || MOCK_USERS;
    const user = users.find(u => u.id === id);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
  
  // Create user
  create: async (data) => {
    await delay();
    const currentUser = checkPermission(PERMISSIONS.USERS_CREATE);
    
    const users = dataStorage.getUsers() || MOCK_USERS;
    
    // Check if email already exists
    if (users.some(u => u.email === data.email)) {
      throw new Error('Email already exists');
    }
    
    // Super Admin can create any role, Admin cannot create Super Admin
    if (currentUser.role === ROLES.ADMIN && data.role === ROLES.SUPER_ADMIN) {
      throw new Error('Admins cannot create Super Admin users');
    }
    
    const newUser = {
      id: generateId(),
      name: data.name,
      email: data.email,
      role: data.role,
      password: data.password || 'password123', // Default password
      status: data.status || 'active',
      createdAt: new Date().toISOString(),
      avatar: null,
    };
    
    const updatedUsers = [...users, newUser];
    dataStorage.setUsers(updatedUsers);
    
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },
  
  // Update user
  update: async (id, data) => {
    await delay();
    const currentUser = checkPermission(PERMISSIONS.USERS_UPDATE);
    
    const users = dataStorage.getUsers() || MOCK_USERS;
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) {
      throw new Error('User not found');
    }
    
    const existingUser = users[index];
    
    // Prevent Admin from modifying Super Admin
    if (currentUser.role === ROLES.ADMIN && existingUser.role === ROLES.SUPER_ADMIN) {
      throw new Error('Admins cannot modify Super Admin users');
    }
    
    // Prevent Admin from assigning Super Admin role
    if (currentUser.role === ROLES.ADMIN && data.role === ROLES.SUPER_ADMIN) {
      throw new Error('Admins cannot assign Super Admin role');
    }
    
    // Check email uniqueness if email is being changed
    if (data.email && data.email !== existingUser.email) {
      if (users.some(u => u.email === data.email && u.id !== id)) {
        throw new Error('Email already exists');
      }
    }
    
    const updatedUser = {
      ...existingUser,
      ...data,
      id: existingUser.id, // Preserve ID
      createdAt: existingUser.createdAt, // Preserve creation date
      password: data.password || existingUser.password, // Keep existing password if not provided
    };
    
    const updatedUsers = [...users];
    updatedUsers[index] = updatedUser;
    dataStorage.setUsers(updatedUsers);
    
    // Update current user in auth storage if updating self
    if (id === currentUser.id) {
      const { password, ...userWithoutPassword } = updatedUser;
      authStorage.setCurrentUser(userWithoutPassword);
    }
    
    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  },
  
  // Delete user
  delete: async (id) => {
    await delay();
    const currentUser = checkPermission(PERMISSIONS.USERS_DELETE);
    
    const users = dataStorage.getUsers() || MOCK_USERS;
    const userToDelete = users.find(u => u.id === id);
    
    if (!userToDelete) {
      throw new Error('User not found');
    }
    
    // Prevent deleting Super Admin (only Super Admin can delete Super Admin)
    if (userToDelete.role === ROLES.SUPER_ADMIN && currentUser.role !== ROLES.SUPER_ADMIN) {
      throw new Error('Only Super Admin can delete Super Admin users');
    }
    
    // Prevent deleting self
    if (id === currentUser.id) {
      throw new Error('Cannot delete your own account');
    }
    
    const filtered = users.filter(u => u.id !== id);
    dataStorage.setUsers(filtered);
    
    return { success: true };
  },
};
