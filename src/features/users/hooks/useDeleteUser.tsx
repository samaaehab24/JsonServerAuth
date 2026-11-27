"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { deleteUserApi } from "../api/deleteuserApi";
export default function useDeleteUser() {
  return useApiMutation({
    mutationFn: deleteUserApi,
    options: {
      retry: 2,
    },
  });
}