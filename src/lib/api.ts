import { readConfig } from './config.js';

export interface ApiOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
}

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
  }
}

export async function api<T = unknown>(path: string, opts: ApiOptions = {}): Promise<T> {
  const cfg = readConfig();
  if (!cfg.apiUrl) {
    throw new ApiError('No API URL configured. Run: peopleclaw config set --api-url <url> --token <token>');
  }
  const url = `${cfg.apiUrl.replace(/\/$/, '')}${path}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'peopleclaw-cli/0.1.0',
  };
  if (cfg.token) headers['Authorization'] = `Bearer ${cfg.token}`;

  const res = await fetch(url, {
    method: opts.method || 'GET',
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });

  const text = await res.text();
  let data: unknown = text;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    /* keep as text */
  }

  if (!res.ok) {
    throw new ApiError(
      `API error ${res.status}: ${typeof data === 'string' ? data : JSON.stringify(data)}`,
      res.status
    );
  }
  return data as T;
}

export function notImplemented(action: string): never {
  console.log(`[peopleclaw] ${action}`);
  console.log('Not yet connected to API. This is the v0.1.0 CLI skeleton.');
  console.log('Configure with: peopleclaw config set --api-url <url> --token <token>');
  process.exit(0);
}
