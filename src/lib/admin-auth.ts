// Admin authentication utility
// Stores credentials in sessionStorage for API calls

const AUTH_KEY = '60dc_admin_auth';

export function getAuthHeader(): string | null {
  if (typeof window === 'undefined') return null;
  const stored = sessionStorage.getItem(AUTH_KEY);
  return stored ? `Basic ${stored}` : null;
}

export function setAuth(username: string, password: string): void {
  const encoded = btoa(`${username}:${password}`);
  sessionStorage.setItem(AUTH_KEY, encoded);
}

export function clearAuth(): void {
  sessionStorage.removeItem(AUTH_KEY);
}

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return !!sessionStorage.getItem(AUTH_KEY);
}

export async function authFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const auth = getAuthHeader();
  const headers = new Headers(options.headers || {});
  if (auth) {
    headers.set('Authorization', auth);
  }
  return fetch(url, { ...options, headers });
}
