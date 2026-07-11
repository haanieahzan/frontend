// Small, dependency-free API client using the browser's built-in fetch.
// Base URL comes from a Vite env var so it's easy to point at your deployed
// backend later without changing code — see .env.local setup in the README.

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

export interface AuthResponse {
  token: string;
  userId: string;
  email: string;
  fullName: string;
  role: "STUDENT" | "LECTURER" | "ADMIN";
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // Backend's GlobalExceptionHandler returns { message: "..." } on errors
    throw new ApiError(data.message ?? "Something went wrong. Please try again.", res.status);
  }

  return data as T;
}

export function login(email: string, password: string) {
  return post<AuthResponse>("/api/auth/login", { email, password });
}

export function register(
  email: string,
  password: string,
  fullName: string,
  role: "STUDENT" | "LECTURER"
) {
  return post<AuthResponse>("/api/auth/register", { email, password, fullName, role });
}
