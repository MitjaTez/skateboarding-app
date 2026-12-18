"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "../lib/api";
import { handleError } from "../lib/handle-error";
import type {
  ArticleItem,
  CreateArticleData,
  PaginatedArticles,
  UpdateArticleVariables,
} from "../services/types";

const buildFormData = (data: {
  title?: string;
  description?: string;
  image?: File;
}) => {
  const form = new FormData();
  if (data.title !== undefined) form.append("title", data.title);
  if (data.description !== undefined)
    form.append("description", data.description);
  if (data.image) form.append("image", data.image);
  return form;
};

const useRefreshArticles = () => {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["articles"] });
};

export const useFetchArticles = (page = 1, limit = 10) =>
  useQuery<PaginatedArticles>({
    queryKey: ["articles", { page, limit }],
    queryFn: async () =>
      (await api.get("/articles", { params: { page, limit } })).data,
    placeholderData: keepPreviousData,
  });

export const useFetchArticle = (id?: number) =>
  useQuery<ArticleItem>({
    queryKey: ["articles", id],
    queryFn: async () => (await api.get(`/articles/${id}`)).data,
    enabled: Number.isInteger(id) && (id as number) > 0,
  });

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

export const useInfiniteArticles = (limit = 10) =>
  useInfiniteQuery({
    queryKey: ["articles", "infinite", limit],
    queryFn: async ({ pageParam }) =>
      (
        await api.get<PaginatedArticles>("/articles", {
          params: { page: pageParam, limit },
        })
      ).data,
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page < last.totalPages ? last.page + 1 : undefined,
  });
