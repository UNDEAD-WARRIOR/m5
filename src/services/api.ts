import type { ApiError } from "../types/api";

const BASE_URL = "https://dummyjson.com";

/**
 * Custom Promise function.
 * resolve dipanggil ketika HTTP request berhasil, reject ketika gagal.
 */
export function requestJson<T>(endpoint: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    fetch(`${BASE_URL}${endpoint}`)
      .then((response) => {
        if (!response.ok) {
          const error: ApiError = {
            message: `Request gagal dengan status ${response.status}`,
            status: response.status,
          };
          reject(error);
          return null;
        }
        return response.json() as Promise<T>;
      })
      .then((result) => {
        if (result !== null) resolve(result);
      })
      .catch((error: unknown) => {
        reject({
          message:
            error instanceof Error
              ? error.message
              : "Tidak dapat terhubung ke server. Periksa koneksi internet.",
        } satisfies ApiError);
      });
  });
}

export { BASE_URL };
