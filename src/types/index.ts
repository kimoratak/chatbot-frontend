// User types
export interface User {
  id: string;
  email: string;
  studentId?: string;
  name: string;
  role: 'student' | 'admin';
  avatarUrl?: string;
  createdAt: string;
}

// Chat types
export interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
  feedback?: 'positive' | 'negative' | null;
  createdAt: string;
}

export interface Source {
  id: string;
  documentId: string;
  documentName: string;
  content: string;
  pageNumber?: number;
  similarity: number;
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  lastMessage?: string;
  messageCount: number;
  createdAt: string;
  updatedAt: string;
}

// Document types
export interface Document {
  id: string;
  filename: string;
  originalName: string;
  fileType: 'pdf' | 'docx';
  fileSize: number;
  pageCount?: number;
  categoryId: string;
  category?: Category;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  uploadedBy: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  documentCount: number;
  parentId?: string;
}

// Analytics types
export interface DashboardStats {
  totalQueries: number;
  totalUsers: number;
  totalDocuments: number;
  answerRate: number;
  queriesChange: number;
  usersChange: number;
}

export interface QueryLog {
  id: string;
  userId: string;
  query: string;
  response: string;
  sourcesUsed: number;
  responseTime: number;
  feedbackScore?: number;
  createdAt: string;
}

export interface PopularQuery {
  query: string;
  count: number;
  lastAsked: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Chat API types
export interface ChatRequest {
  message: string;
  conversationId?: string;
}

export interface ChatResponse {
  message: Message;
  conversationId: string;
}

// Upload types
export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}
