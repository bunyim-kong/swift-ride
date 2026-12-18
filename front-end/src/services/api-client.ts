export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  if (options.method && options.method !== "GET") headers.set("X-SwiftRide-Request", "1");
  if (options.body) headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(`/api${path}`, { ...options, headers, cache: "no-store" });
  } catch (error) {
    if (options.signal?.aborted) throw error;
    throw new ApiError(0, "SwiftRide is temporarily unavailable. Try again in a moment.");
  }

  if (!response.ok) {
    const problem = await response.json().catch(() => null);
    const fallback = response.status >= 500
      ? "SwiftRide is temporarily unavailable. Try again in a moment."
      : "We couldn’t complete your request. Try again.";
    throw new ApiError(response.status, problem?.detail || fallback);
  }

  return response.status === 204 ? undefined as T : response.json();
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong. Try again.";
}
