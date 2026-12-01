"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "../lib/api";
import { handleError } from "../lib/handle-error";
import type {
  CheckIn,
  CreateStreetSpotData,
  StreetListResponse,
  StreetSpot,
} from "./types";

export const useFetchStreetSpots = (page: number, limit = 10) =>
  useQuery<StreetListResponse>({
    queryKey: ["streetSpots", page, limit],
    queryFn: async () =>
      (await api.get("/street", { params: { page, limit } })).data,
  });

export const useFetchStreetSpotById = (id?: number) =>
  useQuery<StreetSpot>({
    queryKey: ["street", id],
    queryFn: async () => (await api.get(`/street/${id}`)).data,
    enabled: !!id,
  });

export const useCreateStreetSpot = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateStreetSpotData) => {
      const form = new FormData();

      form.append("name", data.name);
      form.append("spotType", data.spotType);
      form.append("bestTimeType", data.bestTimeType);
      form.append("parkingType", data.parkingType);
      form.append("surfaceType", data.surfaceType);
      form.append("pedestriansType", data.pedestriansType);
      form.append("latitude", String(data.latitude));
      form.append("longitude", String(data.longitude));

      if (data.description) form.append("description", data.description);

      data.images.forEach((file) => form.append("images", file));

      return (await api.post("/street", form)).data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["streetSpots"] });
    },
    onError: (error) => handleError(error, "Failed to submit the spot"),
  });
};

/* ------------------------------ Check-ins ----------------------------- */

export const useFetchStreetCheckIns = (id?: number) =>
  useQuery<CheckIn[]>({
    queryKey: ["streetCheckIns", id],
    queryFn: async () => (await api.get(`/street/${id}/check-ins`)).data ?? [],
    enabled: !!id,
  });

export const useHasCheckedIn = (id?: number, enabled = true) =>
  useQuery<boolean>({
    queryKey: ["streetCheckedIn", id],
    queryFn: async () =>
      (await api.get(`/street/${id}/check-ins/me`)).data.checkedIn,
    enabled: enabled && !!id,
  });

export const useCheckInStreetSpot = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      (await api.post(`/street/${id}/check-ins`)).data,
    onSuccess: (_, id) => {
      toast.success("Checked in successfully!");
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: ["streetCheckIns", id] }),
        queryClient.invalidateQueries({ queryKey: ["streetCheckedIn", id] }),
      ]);
    },
    onError: (error) => handleError(error, "Failed to check in"),
  });
};

/* ------------------------------- Admin -------------------------------- */

export const useFetchAllStreetSpotsAdmin = (enabled = true) =>
  useQuery<{ data: StreetSpot[]; total: number }>({
    queryKey: ["streetSpotsAdmin"],
    queryFn: async () => (await api.get("/street/admin/all")).data,
    enabled,
  });

const useRefreshSpotLists = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["streetSpotsAdmin"] }),
      queryClient.invalidateQueries({ queryKey: ["streetSpots"] }),
    ]);
};

export const useApproveStreetSpot = () => {
  const refresh = useRefreshSpotLists();
  return useMutation({
    mutationFn: async (id: number) =>
      (await api.patch(`/street/${id}/approve`)).data,
    onSuccess: () => {
      toast.success("Street spot approved");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to approve"),
  });
};

export const useDeclineStreetSpot = () => {
  const refresh = useRefreshSpotLists();
  return useMutation({
    mutationFn: async (id: number) =>
      (await api.patch(`/street/${id}/decline`)).data,
    onSuccess: () => {
      toast.success("Street spot declined");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to decline"),
  });
};

export const useDeleteStreetSpot = () => {
  const refresh = useRefreshSpotLists();
  return useMutation({
    mutationFn: async (id: number) => (await api.delete(`/street/${id}`)).data,
    onSuccess: () => {
      toast.success("Street spot deleted");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to delete"),
  });
};
