// API Response Types
export interface AskResponse {
  answer: string;
  sources: Source[];
  query: string;
  topK?: number;
}

export interface Source {
  id: string;
  title: string;
  url: string;
}

// Chat Message Types
export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  sources?: Source[];
  timestamp: Date;
}

// Admin Types
export interface IngestRequest {
  documents: Document[];
}

export interface Document {
  id: string;
  title: string;
  content: string;
  url?: string;
  metadata?: Record<string, any>;
}

export interface IngestResponse {
  success: boolean;
  message: string;
  documentsProcessed: number;
}

export interface CrawlConfig {
  baseUrl: string;
  algoliaAppId: string;
  algoliaApiKey: string;
  indexName: string;
  webhookUrl: string;
}

export interface CrawlResponse {
  success: boolean;
  jobId: string;
  message: string;
}

export interface JobStatus {
  jobId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: {
    docsProcessed: number;
    chunksInserted: number;
    totalDocs?: number;
    completionPercentage: number;
  };
  message?: string;
  startedAt: string;
  completedAt?: string;
  error?: string;
}

// Error Types
export interface ApiError {
  message: string;
  status?: number;
  details?: any;
}

