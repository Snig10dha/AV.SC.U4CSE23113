import { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { Log } from '../utils/logger';

/**
 * Attaches logging interceptors to an external Axios instance
 */
export const setupLoggingInterceptors = (axiosInstance: AxiosInstance, packageName: import('../types/logger.types').FrontendPackage = 'api') => {
  axiosInstance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      await Log('frontend', 'info', packageName, `Outgoing API request: ${config.method?.toUpperCase()} ${config.url}`);
      return config;
    },
    async (error: AxiosError) => {
      await Log('frontend', 'error', packageName, `API Request Error: ${error.message}`);
      return Promise.reject(error);
    }
  );

  axiosInstance.interceptors.response.use(
    async (response: AxiosResponse) => {
      await Log('frontend', 'info', packageName, `Incoming API response: ${response.status} from ${response.config.url}`);
      return response;
    },
    async (error: AxiosError) => {
      await Log('frontend', 'error', packageName, `API Response Error: ${error.message}`);
      return Promise.reject(error);
    }
  );
};
