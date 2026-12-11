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
import type { FavoritesResponse, PaginationParams } from "./types";

type FavoritePayload = { streetSpotId: number; favorite: boolean };

const useRefreshFavorites = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["streetFavorites"] }),
      queryClient.invalidateQueries({ queryKey: ["streetFavoriteStatus"] }),
    ]);
};

export const useFetchUserFavorites = (
  params?: PaginationParams,
  enabled = true,
) =>
  useQuery<FavoritesResponse>({
    queryKey: ["streetFavorites", params],
    queryFn: async () => (await api.get("/street-favorites", { params })).data,
    enabled,
    placeholderData: keepPreviousData,
  });

export const useCreateFavorite = () => {
  const refresh = useRefreshFavorites();
  return useMutation({
    mutationFn: async (data: FavoritePayload) =>
      (await api.post("/street-favorites", data)).data,
    onSuccess: () => {
      toast.success("Added to favorites");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to add to favorites"),
  });
};

export const useDeleteFavorite = () => {
  const refresh = useRefreshFavorites();
  return useMutation({
    mutationFn: async (data: FavoritePayload) =>
      (await api.delete("/street-favorites", { data })).data,
    onSuccess: () => {
      toast.success("Removed from favorites");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to remove from favorites"),
  });
};

export const useIsStreetspotFavorite = (
  streetSpotId?: number,
  enabled = true,
) =>
  useQuery<boolean>({
    queryKey: ["streetFavoriteStatus", streetSpotId],
    queryFn: async () =>
      (await api.get(`/street-favorites/status/${streetSpotId}`)).data
        .isFavorite,
    enabled: enabled && !!streetSpotId,
  });
