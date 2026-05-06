import axios, { InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { env } from '../config/env';
import { Log } from '../utils/logger';

// Centralized axios configuration
export const apiClient = axios.create({
  baseURL: env.LOG_API_ENDPOINT, // This might be used by the frontend via alias
  timeout: 10000,
});

// Implementation of AXIOS INTERCEPTORS as required
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Add Authorization if needed
    if (env.ACCESS_TOKEN && config.headers) {
      config.headers['Authorization'] = `Bearer ${env.ACCESS_TOKEN}`;
    }

    // Await log usage before request resolves
    await Log("frontend", "info", "api", `Outgoing API request: ${config.method?.toUpperCase()} ${config.url}`);
    
    return config;
  },
  async (error: AxiosError) => {
    await Log("frontend", "error", "api", `API Request Error: ${error.message}`);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  async (response: AxiosResponse) => {
    await Log("frontend", "info", "api", `Incoming API response: ${response.status} from ${response.config.url}`);
    return response;
  },
  async (error: AxiosError) => {
    await Log("frontend", "error", "api", `API Response Error: ${error.message}`);
    return Promise.reject(error);
  }
);
