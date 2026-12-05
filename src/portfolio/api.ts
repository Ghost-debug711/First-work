export async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: options?.body && typeof options.body === 'string'
      ? { 'Content-Type': 'application/json', ...options.headers }
      : options?.headers
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    throw new Error(result?.error || 'The studio service is temporarily unavailable.');
  }
  return result as T;
}
