// LocalStorage utilities for data persistence

const STORAGE_KEYS = {
  AUTH_TOKEN: 'cms_auth_token',
  CURRENT_USER: 'cms_current_user',
  USERS: 'cms_users',
  CONTENT: 'cms_content',
};

// Generic storage functions
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },
};

// Auth-specific storage
export const authStorage = {
  getToken: () => storage.get(STORAGE_KEYS.AUTH_TOKEN),
  setToken: (token) => storage.set(STORAGE_KEYS.AUTH_TOKEN, token),
  removeToken: () => storage.remove(STORAGE_KEYS.AUTH_TOKEN),
  
  getCurrentUser: () => storage.get(STORAGE_KEYS.CURRENT_USER),
  setCurrentUser: (user) => storage.set(STORAGE_KEYS.CURRENT_USER, user),
  removeCurrentUser: () => storage.remove(STORAGE_KEYS.CURRENT_USER),
  
  clearAuth: () => {
    authStorage.removeToken();
    authStorage.removeCurrentUser();
  },
};

// Data storage
export const dataStorage = {
  getUsers: () => storage.get(STORAGE_KEYS.USERS),
  setUsers: (users) => storage.set(STORAGE_KEYS.USERS, users),
  
  getContent: () => storage.get(STORAGE_KEYS.CONTENT),
  setContent: (content) => storage.set(STORAGE_KEYS.CONTENT, content),
};
