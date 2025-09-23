import axios, { AxiosResponse } from 'axios';
import { 
  AskResponse, 
  IngestRequest, 
  IngestResponse, 
  CrawlConfig, 
  CrawlResponse, 
  JobStatus,
  ApiError 
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError: ApiError = {
      message: error.response?.data?.message || error.message || 'An error occurred',
      status: error.response?.status,
      details: error.response?.data,
    };
    return Promise.reject(apiError);
  }
);

// Ask API
export const askQuestion = async (query: string, topK?: number): Promise<AskResponse> => {
  try {
    const response: AxiosResponse<AskResponse> = await api.post('/ask', {
      query,
      topK,
    });
    return response.data;
  } catch (error) {
    throw error as ApiError;
  }
};

// Ingest API
export const ingestDocuments = async (documents: IngestRequest): Promise<IngestResponse> => {
  try {
    const response: AxiosResponse<IngestResponse> = await api.post('/ingest', documents);
    return response.data;
  } catch (error) {
    throw error as ApiError;
  }
};

// Crawl API
export const startCrawlJob = async (config: CrawlConfig): Promise<CrawlResponse> => {
  try {
    const response: AxiosResponse<CrawlResponse> = await api.post('/admin/crawl', config);
    return response.data;
  } catch (error) {
    throw error as ApiError;
  }
};

// Job Status API
export const getJobStatus = async (jobId: string): Promise<JobStatus> => {
  try {
    const response: AxiosResponse<JobStatus> = await api.get(`/jobs/${jobId}`);
    return response.data;
  } catch (error) {
    throw error as ApiError;
  }
};

// Poll job status with exponential backoff
export const pollJobStatus = async (
  jobId: string,
  onUpdate: (status: JobStatus) => void,
  onComplete: (status: JobStatus) => void,
  onError: (error: ApiError) => void,
  maxAttempts: number = 60
): Promise<void> => {
  let attempts = 0;
  let delay = 1000; // Start with 1 second

  const poll = async () => {
    try {
      const status = await getJobStatus(jobId);
      onUpdate(status);

      if (status.status === 'completed' || status.status === 'failed') {
        onComplete(status);
        return;
      }

      attempts++;
      if (attempts >= maxAttempts) {
        onError({
          message: 'Job polling timeout - maximum attempts reached',
          status: 408,
        });
        return;
      }

      // Exponential backoff with max delay of 10 seconds
      delay = Math.min(delay * 1.5, 10000);
      setTimeout(poll, delay);
    } catch (error) {
      onError(error as ApiError);
    }
  };

  poll();
};

export default api;

