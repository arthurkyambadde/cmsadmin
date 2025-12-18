import { ROLES } from '../constants/permissions.js';

// Content statuses
export const CONTENT_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
};

// Mock users with different roles
export const MOCK_USERS = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@cmsadmin.com',
    role: ROLES.SUPER_ADMIN,
    password: 'password123', // In real app, this would be hashed
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    avatar: null,
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@cmsadmin.com',
    role: ROLES.ADMIN,
    password: 'password123',
    status: 'active',
    createdAt: '2024-02-20T14:30:00Z',
    avatar: null,
  },
  {
    id: '3',
    name: 'Carol Williams',
    email: 'carol@cmsadmin.com',
    role: ROLES.EDITOR,
    password: 'password123',
    status: 'active',
    createdAt: '2024-03-10T09:15:00Z',
    avatar: null,
  },
  {
    id: '4',
    name: 'David Brown',
    email: 'david@cmsadmin.com',
    role: ROLES.VIEWER,
    password: 'password123',
    status: 'active',
    createdAt: '2024-04-05T16:45:00Z',
    avatar: null,
  },
  {
    id: '5',
    name: 'Emma Davis',
    email: 'emma@cmsadmin.com',
    role: ROLES.EDITOR,
    password: 'password123',
    status: 'active',
    createdAt: '2024-05-12T11:20:00Z',
    avatar: null,
  },
];

// Mock content items
export const MOCK_CONTENT = [
  {
    id: '1',
    title: 'Getting Started with CMS',
    body: 'This is a comprehensive guide to getting started with our content management system. Learn the basics and best practices.',
    status: CONTENT_STATUS.PUBLISHED,
    authorId: '2',
    createdAt: '2024-06-01T10:00:00Z',
    updatedAt: '2024-06-01T10:00:00Z',
    publishedAt: '2024-06-01T12:00:00Z',
    version: 1,
    versions: [
      {
        version: 1,
        updatedAt: '2024-06-01T10:00:00Z',
        updatedBy: '2',
      },
    ],
  },
  {
    id: '2',
    title: 'Advanced Content Strategies',
    body: 'Explore advanced strategies for content creation, optimization, and distribution across multiple channels.',
    status: CONTENT_STATUS.PUBLISHED,
    authorId: '3',
    createdAt: '2024-06-15T14:30:00Z',
    updatedAt: '2024-06-16T09:15:00Z',
    publishedAt: '2024-06-16T10:00:00Z',
    version: 2,
    versions: [
      {
        version: 1,
        updatedAt: '2024-06-15T14:30:00Z',
        updatedBy: '3',
      },
      {
        version: 2,
        updatedAt: '2024-06-16T09:15:00Z',
        updatedBy: '3',
      },
    ],
  },
  {
    id: '3',
    title: 'SEO Best Practices 2024',
    body: 'Stay ahead of the curve with the latest SEO best practices and algorithm updates for 2024.',
    status: CONTENT_STATUS.DRAFT,
    authorId: '3',
    createdAt: '2024-07-20T11:00:00Z',
    updatedAt: '2024-07-20T11:00:00Z',
    publishedAt: null,
    version: 1,
    versions: [
      {
        version: 1,
        updatedAt: '2024-07-20T11:00:00Z',
        updatedBy: '3',
      },
    ],
  },
  {
    id: '4',
    title: 'Content Marketing Trends',
    body: 'Discover the latest trends in content marketing and how to leverage them for your business growth.',
    status: CONTENT_STATUS.PUBLISHED,
    authorId: '2',
    createdAt: '2024-08-05T08:45:00Z',
    updatedAt: '2024-08-05T08:45:00Z',
    publishedAt: '2024-08-05T10:00:00Z',
    version: 1,
    versions: [
      {
        version: 1,
        updatedAt: '2024-08-05T08:45:00Z',
        updatedBy: '2',
      },
    ],
  },
  {
    id: '5',
    title: 'User Experience Guidelines',
    body: 'Essential guidelines for creating exceptional user experiences in web and mobile applications.',
    status: CONTENT_STATUS.DRAFT,
    authorId: '5',
    createdAt: '2024-09-10T13:20:00Z',
    updatedAt: '2024-09-10T13:20:00Z',
    publishedAt: null,
    version: 1,
    versions: [
      {
        version: 1,
        updatedAt: '2024-09-10T13:20:00Z',
        updatedBy: '5',
      },
    ],
  },
  {
    id: '6',
    title: 'Archived: Old Marketing Strategy',
    body: 'This content has been archived as it contains outdated information.',
    status: CONTENT_STATUS.ARCHIVED,
    authorId: '2',
    createdAt: '2023-12-01T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    publishedAt: '2023-12-05T10:00:00Z',
    archivedAt: '2024-01-15T10:00:00Z',
    version: 1,
    versions: [
      {
        version: 1,
        updatedAt: '2023-12-01T10:00:00Z',
        updatedBy: '2',
      },
    ],
  },
];

// Helper function to get user by ID
export const getUserById = (id) => {
  return MOCK_USERS.find(user => user.id === id);
};

// Helper function to get user by email
export const getUserByEmail = (email) => {
  return MOCK_USERS.find(user => user.email === email);
};

// Helper function to get content by ID
export const getContentById = (id) => {
  return MOCK_CONTENT.find(content => content.id === id);
};

// Helper function to get content by author
export const getContentByAuthor = (authorId) => {
  return MOCK_CONTENT.filter(content => content.authorId === authorId);
};

// Helper function to get content by status
export const getContentByStatus = (status) => {
  return MOCK_CONTENT.filter(content => content.status === status);
};
