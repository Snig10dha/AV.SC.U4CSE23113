import axios from 'axios';
import { StackType, LogLevel, FrontendPackage, LogPayload, LogResponse } from '../types/logger.types';
import { env } from '../config/env';

/**
 * Validates the logger parameters
 */
const validateParams = (stack: StackType, level: LogLevel, packageName: FrontendPackage, message: string) => {
  if (!stack || stack !== 'frontend') throw new Error("Invalid stack");
  if (!['debug', 'info', 'warn', 'error', 'fatal'].includes(level)) throw new Error("Invalid level");
  if (!packageName) throw new Error("Package name is required");
  if (!message) throw new Error("Message is required");
};

/**
 * Professional centralized logger implementation.
 * Parameter order: stack, level, package, message
 */
export const Log = async (
  stack: StackType,
  level: LogLevel,
  packageName: FrontendPackage,
  message: string
): Promise<LogResponse> => {
  try {
    validateParams(stack, level, packageName, message);

    const payload: LogPayload = {
      stack,
      level,
      package: packageName,
      message,
    };

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (env.ACCESS_TOKEN) {
      headers['Authorization'] = `Bearer ${env.ACCESS_TOKEN}`;
    }

    await axios.post(env.LOG_API_ENDPOINT, payload, {
      headers,
      timeout: 5000,
      // Prevents axios from throwing an exception if status is not 2xx
      validateStatus: () => true,
    });

    return { success: true, message: "Logged successfully" };
  } catch (error: any) {
    // We intentionally swallow exceptions to not crash the main application,
    // but we return a structured error response. No console.log used.
    return { success: false, error: error.message };
  }
};
