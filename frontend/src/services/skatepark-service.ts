"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "../lib/api";
import { handleError } from "../lib/handle-error";
import type {
  CreateSkateparkData,
  PaginationParams,
  Skatepark,
  SkateparkFavorite,
  SkateparkFavoritesResponse,
} from "./skatepark-types";

export const useFetchSkateparks = () =>
  useQuery<Skatepark[]>({
    queryKey: ["skateparks"],
    queryFn: async () => (await api.get("/skateparks")).data,
  });

export const useFetchSkateparkById = (id?: number) =>
  useQuery<Skatepark>({
    queryKey: ["skatepark", id],
    queryFn: async () => (await api.get(`/skateparks/${id}`)).data,
    enabled: !!id,
  });

export const useCreateSkatepark = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateSkateparkData) => {
      const form = new FormData();

      form.append("name", data.name);
      form.append("surfaceType", data.surfaceType);
      form.append("lightType", data.lightType);
      form.append("crowdType", data.crowdType);
      form.append("latitude", String(data.latitude));
      form.append("longitude", String(data.longitude));
      form.append("entryFee", String(data.entryFee));

      if (data.openingHours) form.append("openingHours", data.openingHours);
      if (data.description) form.append("description", data.description);

      data.images.forEach((file) => form.append("images", file));

      return (await api.post<Skatepark>("/skateparks", form)).data;
    },
    onSuccess: () => {
      toast.success("Skatepark added");
      return queryClient.invalidateQueries({ queryKey: ["skateparks"] });
    },
    onError: (error) => handleError(error, "Failed to add the skatepark"),
  });
};

export const useDeleteSkatepark = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) =>
      (await api.delete(`/skateparks/${id}`)).data,
    onSuccess: () => {
      toast.success("Skatepark deleted");
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: ["skateparks"] }),
        queryClient.invalidateQueries({ queryKey: ["skateparkFavorites"] }),
      ]);
    },
    onError: (error) => handleError(error, "Failed to delete the skatepark"),
  });
};

export const useFetchSkateparkFavorites = (
  params?: PaginationParams,
  enabled = true,
) =>
  useQuery<SkateparkFavoritesResponse>({
    queryKey: ["skateparkFavorites", params],
    queryFn: async () =>
      (await api.get("/skatepark-favorites", { params })).data,
    enabled,
  });

export const useAddSkateparkFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (skateparkId: number) =>
      (
        await api.post<SkateparkFavorite>("/skatepark-favorites", {
          skateparkId,
        })
      ).data,
    onSuccess: () => {
      toast.success("Added to favorites");
      return queryClient.invalidateQueries({
        queryKey: ["skateparkFavorites"],
      });
    },
    onError: (error) => handleError(error, "Failed to add to favorites"),
  });
};

export const useRemoveSkateparkFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (skateparkId: number) => {
      await api.delete(`/skatepark-favorites/${skateparkId}`);
    },
    onSuccess: () => {
      toast.success("Removed from favorites");
      return queryClient.invalidateQueries({
        queryKey: ["skateparkFavorites"],
      });
    },
    onError: (error) => handleError(error, "Failed to remove from favorites"),
  });
};
