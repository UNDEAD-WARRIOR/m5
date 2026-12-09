import type { ApiResponse } from "../types/api";
import type { Member } from "../types/member";
import { requestJson } from "./api";
import { delay } from "../utils/delay";

/** Custom async function dengan async/await untuk mengambil data anggota. */
export async function getMembers(): Promise<Member[]> {
  await delay(300);
  const response = await requestJson<ApiResponse<Member>>("/users?limit=6");
  return response.users ?? [];
}

/** Contoh custom async function lain untuk mengambil satu anggota berdasarkan ID. */
export async function getMemberById(id: number): Promise<Member> {
  return await requestJson<Member>(`/users/${id}`);
}
