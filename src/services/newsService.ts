import type { ApiResponse } from "../types/api";
import type { NewsItem } from "../types/news";
import { requestJson } from "./api";

/** Mengambil berita dengan Promise .then() dan .catch(). */
export function getLatestNews(): Promise<NewsItem[]> {
  return requestJson<ApiResponse<NewsItem>>("/posts?limit=3").then((response) => {
    return response.posts ?? [];
  });
}
