"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { handleError } from "../lib/handle-error";

export interface Notification {
  id: number;
  userId: number;
  type: "SPOT_APPROVED" | "SPOT_REJECTED" | "INFO";
  title: string;
  message: string;
  read: boolean;
  entityId?: number;
  createdAt: string;
}

export const useFetchNotifications = (userId?: number) =>
  useQuery<Notification[]>({
    queryKey: ["notifications", userId, "list"],
    queryFn: async () => (await api.get("/notification")).data,
    enabled: !!userId,
  });

export const useFetchUnreadCount = (userId?: number) =>
  useQuery<number>({
    queryKey: ["notifications", userId, "unread-count"],
    queryFn: async () => (await api.get("/notification/unread-count")).data,
    enabled: !!userId,
    refetchInterval: 60_000,
  });

export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) =>
      (await api.patch(`/notification/${id}/read`)).data,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["notifications"] }),
    onError: (error) => handleError(error, "Failed to mark as read"),
  });
};

export const useMarkAllNotificationsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => (await api.patch("/notification/read-all")).data,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["notifications"] }),
    onError: (error) => handleError(error, "Failed to mark all as read"),
  });
};
