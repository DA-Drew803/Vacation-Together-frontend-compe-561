const listeners = new Set<() => void>();

export function getAccessToken(): string | null {
  // Tokens are HttpOnly cookies.
  // JavaScript must not be able to read them.
  return null;
}

export function setAccessToken(_token: string): void {
  // Compatibility function.
  // The token is intentionally not stored.
  listeners.forEach((listener) => listener());
}

export function clearAccessToken(): void {
  listeners.forEach((listener) => listener());
}

export function subscribeToAuthSession(
  listener: () => void,
): () => void {
  listeners.add(listener);

  return () => listeners.delete(listener);
}