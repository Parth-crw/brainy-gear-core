/**
 * Brainy Gear — Core Library
 *
 * Shared types, utilities, and constants for all Brainy Gear services.
 * @packageDocumentation
 */

// ── Core Types ────────────────────────────────────────────────────────────────

/** Standard API response envelope */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    timestamp: string;
    requestId: string;
  };
}

/** Service health status */
export interface HealthStatus {
  service: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  version: string;
  uptime: number;
  checks: Record<string, { status: string; latency: number }>;
}

/** Environment configuration shape */
export interface AppConfig {
  env: 'development' | 'staging' | 'production';
  port: number;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  database: {
    host: string;
    port: number;
    name: string;
    poolMin: number;
    poolMax: number;
  };
  redis: {
    host: string;
    port: number;
  };
}

// ── Utility Functions ─────────────────────────────────────────────────────────

/** Generate a unique request ID */
export function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/** Safe JSON parse with fallback */
export function safeJsonParse<T>(input: string, fallback: T): T {
  try {
    return JSON.parse(input) as T;
  } catch {
    return fallback;
  }
}
