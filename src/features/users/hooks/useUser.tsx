"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getUsersApi } from "../api/getuerApi";

export default function useUsers() {
  return useApiQuery({
    queryKey: ["users"],
    queryFn: getUsersApi,
    options: {
      retry: 2,
    },
  });
}