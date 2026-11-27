import ApiClient from "@/services/ApiClient";

export function deleteUserApi(id: number): Promise<unknown> {
  return ApiClient.delete<unknown>(`/users/${id}`);
}