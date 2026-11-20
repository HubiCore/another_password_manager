import { API_BASE } from "./config";
import { NewsType } from "./types";

const TIMEOUT_MS = 8000;

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
};

async function request<T>(path: string, { method = "GET", body }: RequestOptions = {}): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let res: Response;

  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (e) {
    const timedOut = (e as Error).name === "AbortError";

    throw new ApiError(
      timedOut
        ? `Serwer nie odpowiedział w ${TIMEOUT_MS / 1000} s. Sprawdź adres: ${API_BASE}`
        : `Brak połączenia z ${API_BASE}.`,
    );
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new ApiError(`HTTP ${res.status}: ${text || res.statusText}`, res.status);
  }

  return (await res.json()) as T;
}

export const api = {
  listNews() {
    return request<NewsType[]>("/news", { method: "GET" });
  },
  async getHaveIBeenPwnedLeaks(subhash: string): Promise<string> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let res: Response;

    try {
      res = await fetch(`https://api.pwnedpasswords.com/range/${subhash}`, {
        method: "GET",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
      });
    } catch (e) {
      const timedOut = (e as Error).name === "AbortError";

      throw new ApiError(
        timedOut
          ? `Serwer nie odpowiedział w ${TIMEOUT_MS / 1000} s.`
          : `Brak połączenia z https://api.pwnedpasswords.com.`,
      );
    } finally {
      clearTimeout(timer);
    }

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new ApiError(`HTTP ${res.status}: ${text || res.statusText}`, res.status);
    }

    return await res.text();
  }
}