import { API_BASE_URL } from "./config";

type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

type RequestOptions = {
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  token?: string | null;
  isFormData?: boolean;
};

export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const {
    method = "GET",
    body,
    headers = {},
    token,
    isFormData = false,
  } = options;

  const finalHeaders: Record<string, string> = {
    ...headers,
  };

  if (!isFormData) {
    finalHeaders["Content-Type"] = "application/json";
  }

  if (token) {
    finalHeaders["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: finalHeaders,
    body: body
      ? isFormData
        ? (body as BodyInit)
        : JSON.stringify(body)
      : undefined,
    credentials: "include",
  });

  let data: unknown = null;

  const contentType = response.headers.get("content-type");

  if (contentType?.includes("application/json")) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "mensaje" in data &&
      typeof (data as { mensaje?: unknown }).mensaje === "string"
        ? (data as { mensaje: string }).mensaje
        : typeof data === "object" &&
          data !== null &&
          "msg" in data &&
          typeof (data as { msg?: unknown }).msg === "string"
        ? (data as { msg: string }).msg
        : `Error HTTP ${response.status}`;

    throw new ApiError(message, response.status, data);
  }

  return data as T;
}