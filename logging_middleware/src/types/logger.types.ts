export type StackType = "frontend";

export type LogLevel =
  | "debug"
  | "info"
  | "warn"
  | "error"
  | "fatal";

export type FrontendPackage =
  | "api"
  | "component"
  | "hook"
  | "page"
  | "state"
  | "style"
  | "auth"
  | "config"
  | "middleware"
  | "utils";

export interface LogPayload {
  stack: StackType;
  level: LogLevel;
  package: FrontendPackage;
  message: string;
}

export interface LogResponse {
  success: boolean;
  message?: string;
  error?: any;
}
