"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "../lib/api";
import { handleError } from "../lib/handle-error";

export interface AverageRating {
  average: number;
  count: number;
}

export const useFetchAverageRating = (streetId?: number) =>
  useQuery<AverageRating>({
    queryKey: ["streetRating", "average", streetId],
    queryFn: async () =>
      (await api.get(`/ratings/street/${streetId}/average`)).data,
    enabled: !!streetId,
  });

export const useFetchUsersVote = (streetId?: number, enabled = true) =>
  useQuery<{ score: number | null }>({
    queryKey: ["streetRating", "me", streetId],
    queryFn: async () => (await api.get(`/ratings/street/${streetId}/me`)).data,
    enabled: enabled && !!streetId,
  });

export const useCreateRating = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { streetId: number; score: number }) =>
      (await api.post("/ratings", data)).data,
    onSuccess: () => {
      toast.success("Thanks for rating!");
      return queryClient.invalidateQueries({ queryKey: ["streetRating"] });
    },
    onError: (error) => handleError(error, "Failed to save your rating"),
  });
};
