import ApiClient from "@/services/ApiClient";
import { ResponseUser } from "./getuserApi";

export function getUsersApi(): Promise<ResponseUser[]> {
  return ApiClient.get<ResponseUser[]>("/users");
}