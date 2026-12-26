const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "https://dummyjson.com";

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export interface HttpResult<T> {
  data: T;
  status: number;
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
};

async function requestWithStatus<T>(
  path: string,
  options: RequestOptions = {},
): Promise<HttpResult<T>> {
  const { method = "GET", body, signal } = options;
  const hasBody = body !== undefined;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: hasBody ? { "Content-Type": "application/json" } : undefined,
    body: hasBody ? JSON.stringify(body) : undefined,
    signal,
  });

  if (!res.ok) {
    throw new ApiError(res.status, `HTTP ${res.status} tại ${method} ${path}`);
  }

  const data: unknown = await res.json();
  return { data: data as T, status: res.status };
}

export async function getJson<T>(
  path: string,
  signal?: AbortSignal,
): Promise<T> {
  const result = await requestWithStatus<T>(path, { signal });
  return result.data;
}

export function postJsonWithStatus<T>(
  path: string,
  body: unknown,
  signal?: AbortSignal,
): Promise<HttpResult<T>> {
  return requestWithStatus<T>(path, { method: "POST", body, signal });
}
