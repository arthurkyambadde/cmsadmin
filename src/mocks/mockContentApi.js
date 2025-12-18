import { MOCK_CONTENT, CONTENT_STATUS, getUserById } from './mockData.js';
import { dataStorage, authStorage } from '../utils/localStorage.js';
import { PERMISSIONS, roleHasPermission } from '../constants/permissions.js';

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

// Mock Content API
export const mockContentApi = {
  // Get all content
  getAll: async (filters = {}) => {
    await delay();
    checkPermission(PERMISSIONS.CONTENT_READ);
    
    let content = dataStorage.getContent();
    if (!content) {
      content = MOCK_CONTENT;
      dataStorage.setContent(content);
    }
    
    // Apply filters
    let filtered = [...content];
    
    if (filters.status) {
      filtered = filtered.filter(item => item.status === filters.status);
    }
    
    if (filters.authorId) {
      filtered = filtered.filter(item => item.authorId === filters.authorId);
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchLower) ||
        item.body.toLowerCase().includes(searchLower)
      );
    }
    
    // Sort by updatedAt (newest first)
    filtered.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    
    // Add author information
    const contentWithAuthors = filtered.map(item => ({
      ...item,
      author: getUserById(item.authorId),
    }));
    
    return contentWithAuthors;
  },
  
  // Get content by ID
  getById: async (id) => {
    await delay();
    checkPermission(PERMISSIONS.CONTENT_READ);
    
    const content = dataStorage.getContent() || MOCK_CONTENT;
    const item = content.find(c => c.id === id);
    
    if (!item) {
      throw new Error('Content not found');
    }
    
    return {
      ...item,
      author: getUserById(item.authorId),
    };
  },
  
  // Create content
  create: async (data) => {
    await delay();
    const currentUser = checkPermission(PERMISSIONS.CONTENT_CREATE);
    
    const content = dataStorage.getContent() || MOCK_CONTENT;
    
    const newContent = {
      id: generateId(),
      title: data.title,
      body: data.body,
      status: data.status || CONTENT_STATUS.DRAFT,
      authorId: currentUser.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: data.status === CONTENT_STATUS.PUBLISHED ? new Date().toISOString() : null,
      version: 1,
      versions: [
        {
          version: 1,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUser.id,
        },
      ],
    };
    
    const updatedContent = [...content, newContent];
    dataStorage.setContent(updatedContent);
    
    return {
      ...newContent,
      author: currentUser,
    };
  },
  
  // Update content
  update: async (id, data) => {
    await delay();
    const currentUser = checkPermission(PERMISSIONS.CONTENT_UPDATE);
    
    const content = dataStorage.getContent() || MOCK_CONTENT;
    const index = content.findIndex(c => c.id === id);
    
    if (index === -1) {
      throw new Error('Content not found');
    }
    
    const existingContent = content[index];
    const newVersion = existingContent.version + 1;
    
    const updatedItem = {
      ...existingContent,
      ...data,
      id: existingContent.id, // Preserve ID
      authorId: existingContent.authorId, // Preserve original author
      createdAt: existingContent.createdAt, // Preserve creation date
      updatedAt: new Date().toISOString(),
      version: newVersion,
      versions: [
        ...existingContent.versions,
        {
          version: newVersion,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUser.id,
        },
      ],
    };
    
    const updatedContent = [...content];
    updatedContent[index] = updatedItem;
    dataStorage.setContent(updatedContent);
    
    return {
      ...updatedItem,
      author: getUserById(updatedItem.authorId),
    };
  },
  
  // Delete content
  delete: async (id) => {
    await delay();
    checkPermission(PERMISSIONS.CONTENT_DELETE);
    
    const content = dataStorage.getContent() || MOCK_CONTENT;
    const filtered = content.filter(c => c.id !== id);
    
    if (filtered.length === content.length) {
      throw new Error('Content not found');
    }
    
    dataStorage.setContent(filtered);
    return { success: true };
  },
  
  // Publish content
  publish: async (id) => {
    await delay();
    checkPermission(PERMISSIONS.CONTENT_PUBLISH);
    
    const content = dataStorage.getContent() || MOCK_CONTENT;
    const index = content.findIndex(c => c.id === id);
    
    if (index === -1) {
      throw new Error('Content not found');
    }
    
    const updatedItem = {
      ...content[index],
      status: CONTENT_STATUS.PUBLISHED,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const updatedContent = [...content];
    updatedContent[index] = updatedItem;
    dataStorage.setContent(updatedContent);
    
    return {
      ...updatedItem,
      author: getUserById(updatedItem.authorId),
    };
  },
  
  // Archive content
  archive: async (id) => {
    await delay();
    checkPermission(PERMISSIONS.CONTENT_ARCHIVE);
    
    const content = dataStorage.getContent() || MOCK_CONTENT;
    const index = content.findIndex(c => c.id === id);
    
    if (index === -1) {
      throw new Error('Content not found');
    }
    
    const updatedItem = {
      ...content[index],
      status: CONTENT_STATUS.ARCHIVED,
      archivedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const updatedContent = [...content];
    updatedContent[index] = updatedItem;
    dataStorage.setContent(updatedContent);
    
    return {
      ...updatedItem,
      author: getUserById(updatedItem.authorId),
    };
  },
};
