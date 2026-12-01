import type { AppState } from './storage';

export interface MongoHealthStatus {
  ok: boolean;
  connected: boolean;
  configured: boolean;
  database: string;
  message?: string;
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

function apiUrl(path: string): string {
  return `${API_BASE}${path}`;
}

export async function checkMongoHealth(): Promise<MongoHealthStatus> {
  try {
    const res = await fetch(apiUrl('/api/health'));
    const data = await res.json();
    return {
      ok: Boolean(data.ok),
      connected: Boolean(data.connected),
      configured: Boolean(data.configured),
      database: data.database || 'lta_life_tracker',
      message: data.message,
    };
  } catch {
    return {
      ok: false,
      connected: false,
      configured: false,
      database: 'lta_life_tracker',
      message: 'MongoDB API server is not running. Start it with "npm run server".',
    };
  }
}

export async function loadStateFromMongo(
  userKey: string
): Promise<{ found: boolean; state: AppState | null; updatedAt?: string }> {
  const res = await fetch(apiUrl(`/api/state?userKey=${encodeURIComponent(userKey)}`));
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to load state from MongoDB');
  }
  const data = await res.json();
  return {
    found: Boolean(data.found),
    state: data.state || null,
    updatedAt: data.updatedAt,
  };
}

export async function saveStateToMongo(
  userKey: string,
  state: AppState
): Promise<{ ok: boolean; updatedAt: string }> {
  const res = await fetch(apiUrl('/api/state'), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userKey, state }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to save state to MongoDB');
  }
  return res.json();
}
