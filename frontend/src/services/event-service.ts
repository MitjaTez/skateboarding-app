"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "../lib/api";
import { handleError } from "../lib/handle-error";
import type { CreateEventData, EventItem, UpdateEventVariables } from "./types";

export const useFetchEvents = () =>
  useQuery<EventItem[]>({
    queryKey: ["events"],
    queryFn: async () => (await api.get("/events")).data,
  });

export const useFetchEventById = (id?: number) =>
  useQuery<EventItem>({
    queryKey: ["events", id],
    queryFn: async () => (await api.get(`/events/${id}`)).data,
    enabled: !!id,
  });

export const useCreateEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateEventData) =>
      (await api.post("/events", data)).data,
    onSuccess: () => {
      toast.success("Event created successfully");
      return queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    onError: (error) => handleError(error, "Failed to create event"),
  });
};

export const useEditEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: UpdateEventVariables) =>
      (await api.patch(`/events/${id}`, data)).data,
    onSuccess: () => {
      toast.success("Event updated successfully");
      return queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    onError: (error) => handleError(error, "Failed to update event"),
  });
};

export const useDeleteEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => (await api.delete(`/events/${id}`)).data,
    onSuccess: () => {
      toast.success("Event deleted successfully");
      return queryClient.invalidateQueries({ queryKey: ["events"] });
    },
    onError: (error) => handleError(error, "Failed to delete event"),
  });
};
