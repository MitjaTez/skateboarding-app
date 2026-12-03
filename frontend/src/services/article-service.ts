"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "../lib/api";
import { handleError } from "../lib/handle-error";
import type {
  ArticleItem,
  CreateArticleData,
  DeleteArticleImageVariables,
  UpdateArticleVariables,
} from "../services/types";

const buildFormData = (data: {
  title?: string;
  description?: string;
  images?: File[];
}) => {
  const form = new FormData();
  if (data.title !== undefined) form.append("title", data.title);
  if (data.description !== undefined)
    form.append("description", data.description);
  data.images?.forEach((file) => form.append("images", file));
  return form;
};

// ["articles"] is a prefix of ["articles", id], so this refreshes both
const useRefreshArticles = () => {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["articles"] });
};

export const useFetchArticles = () =>
  useQuery<ArticleItem[]>({
    queryKey: ["articles"],
    queryFn: async () => (await api.get("/articles")).data,
  });

export const useFetchArticle = (id?: number) =>
  useQuery<ArticleItem>({
    queryKey: ["articles", id],
    queryFn: async () => (await api.get(`/articles/${id}`)).data,
    enabled: Number.isInteger(id) && (id as number) > 0,
  });

/* ------------------------------- Admin -------------------------------- */

export const useCreateArticle = () => {
  const refresh = useRefreshArticles();
  return useMutation({
    mutationFn: async (data: CreateArticleData) =>
      (await api.post("/articles", buildFormData(data))).data,
    onSuccess: () => {
      toast.success("Article created successfully");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to create article"),
  });
};

export const useEditArticle = () => {
  const refresh = useRefreshArticles();
  return useMutation({
    mutationFn: async ({ id, ...data }: UpdateArticleVariables) =>
      (await api.patch(`/articles/${id}`, buildFormData(data))).data,
    onSuccess: () => {
      toast.success("Article updated successfully");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to update article"),
  });
};

export const useDeleteArticleImage = () => {
  const refresh = useRefreshArticles();
  return useMutation({
    mutationFn: async ({ articleId, imageId }: DeleteArticleImageVariables) =>
      (await api.delete(`/articles/${articleId}/images/${imageId}`)).data,
    onSuccess: () => {
      toast.success("Image removed");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to remove image"),
  });
};

export const useDeleteArticle = () => {
  const refresh = useRefreshArticles();
  return useMutation({
    mutationFn: async (id: number) =>
      (await api.delete(`/articles/${id}`)).data,
    onSuccess: () => {
      toast.success("Article deleted successfully");
      return refresh();
    },
    onError: (error) => handleError(error, "Failed to delete article"),
  });
};
