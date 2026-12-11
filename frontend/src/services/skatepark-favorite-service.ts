"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "../lib/api";
import { handleError } from "../lib/handle-error";
import type {
  PaginationParams,
  SkateparkFavoritesResponse,
} from "./skatepark-types";

const useRefreshFavorites = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["skateparkFavorites"] }),
      queryClient.invalidateQueries({ queryKey: ["skateparkFavoriteStatus"] }),
    ]);
};

export const useFetchUserSkateparkFavorites = (
  params?: PaginationParams,
  enabled = true,
) =>
  useQuery<SkateparkFavoritesResponse>({
    queryKey: ["skateparkFavorites", params],
    queryFn: async () =>
      (await api.get("/skatepark-favorites", { params })).data,
    enabled,
    placeholderData: keepPreviousData,
  });

export const useCreateSkateparkFavorite = () => {
  const refresh = useRefreshFavorites();
  return useMutation({
    mutationFn: async (skateparkId: number) =>
      (await api.post("/skatepark-favorites", { skateparkId })).data,
    onSuccess: () => {
      toast.success("Added to favorites");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to add to favorites"),
  });
};

export const useDeleteSkateparkFavorite = () => {
  const refresh = useRefreshFavorites();
  return useMutation({
    mutationFn: async (skateparkId: number) => {
      await api.delete(`/skatepark-favorites/${skateparkId}`);
    },
    onSuccess: () => {
      toast.success("Removed from favorites");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to remove from favorites"),
  });
};

export const useIsSkateparkFavorite = (skateparkId?: number, enabled = true) =>
  useQuery<boolean>({
    queryKey: ["skateparkFavoriteStatus", skateparkId],
    queryFn: async () =>
      (await api.get(`/skatepark-favorites/status/${skateparkId}`)).data
        .isFavorite,
    enabled: enabled && !!skateparkId,
  });
