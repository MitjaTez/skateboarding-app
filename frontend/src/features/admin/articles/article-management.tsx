"use client";

import { useEffect, useMemo, useState } from "react";
import Dropzone from "react-dropzone";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  useCreateArticle,
  useDeleteArticle,
  useEditArticle,
  useFetchArticles,
} from "@/src/services/article-service";
import type { ArticleItem } from "@/src/services/types";

const MAX_BYTES = 5 * 1024 * 1024;

const validator = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title is too long"),
  description: z.string().min(1, "Description is required"),
});

type FormFields = z.infer<typeof validator>;

const EMPTY: FormFields = { title: "", description: "" };

const fieldLabel = "mb-1 block text-sm text-secondary-title-color";
const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-main-title-color placeholder:text-white/20 focus:border-brand/40 focus:outline-none transition-colors";
const pageButtonCls =
  "cursor-pointer rounded-lg border border-white/10 px-3 py-1 disabled:cursor-default disabled:opacity-40";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-widest text-white/30">
        {children}
      </span>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-sm text-red-400">{message}</p>;
}

function Thumb({
  src,
  alt,
  onRemove,
}: {
  src: string;
  alt: string;
  onRemove?: () => void;
}) {
  return (
    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10">
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove image"
          className="absolute right-0.5 top-0.5 z-10 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/70 text-xs text-white hover:bg-black"
        >
          ×
        </button>
      )}
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}

export default function ArticleManagement() {
  const [page, setPage] = useState(1);
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(
    null,
  );
  const [confirmingId, setConfirmingId] = useState<number | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const { mutate: createArticle, isPending: isCreating } = useCreateArticle();
  const { mutate: editArticle, isPending: isEditing } = useEditArticle();
  const { mutate: deleteArticle, isPending: isDeleting } = useDeleteArticle();
  const { data, isLoading, isError } = useFetchArticles(page);

  const articles = data?.data ?? [];
  const totalPages = data?.totalPages ?? 1;
  const isSaving = isCreating || isEditing;
  const editingId = editingArticle?.id ?? null;
  const currentImage = editingArticle?.image ?? null;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormFields>({
    resolver: zodResolver(validator),
    defaultValues: EMPTY,
  });

  const preview = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file],
  );

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  // Go back a page if deleting emptied the current one
  useEffect(() => {
    if (data && page > 1 && data.data.length === 0) setPage(page - 1);
  }, [data, page]);

  const cancelEdit = () => {
    setEditingArticle(null);
    setFile(null);
    reset(EMPTY);
  };

  const handleEdit = (article: ArticleItem) => {
    setConfirmingId(null);
    setEditingArticle(article);
    setFile(null);
    reset({ title: article.title, description: article.description });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: number) => {
    deleteArticle(id, {
      onSuccess: () => {
        setConfirmingId(null);
        if (editingId === id) cancelEdit();
      },
    });
  };

  const onSubmit: SubmitHandler<FormFields> = (values) => {
    const image = file ?? undefined;

    if (editingArticle) {
      editArticle(
        { id: editingArticle.id, ...values, image },
        { onSuccess: cancelEdit },
      );
    } else {
      createArticle(
        { ...values, image },
        {
          onSuccess: () => {
            reset(EMPTY);
            setFile(null);
            setPage(1); // the new article is on the first page
          },
        },
      );
    }
  };

  return (
    <div className="flex justify-center px-3 pb-16 pt-8">
      <div className="grid w-full max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={`flex flex-col gap-6 self-start rounded-2xl border bg-[#1a1a1a] p-5 transition-colors md:p-8 lg:sticky lg:top-6 lg:col-span-2 ${
            editingArticle ? "border-brand/40" : "border-white/10"
          }`}
        >
          <div className="pb-2 text-center">
            <h1 className="text-[24px] text-main-title-color">
              {editingArticle ? "Edit article" : "Add an article"}
            </h1>
            <p className="mt-1 text-sm text-secondary-title-color">
              {editingArticle
                ? "Update the details, or replace the photo"
                : "Fill in the details below"}
            </p>
          </div>

          <div>
            <SectionLabel>Basics</SectionLabel>
            <div className="flex flex-col gap-4">
              <div>
                <label htmlFor="title" className={fieldLabel}>
                  Title
                </label>
                <input
                  {...register("title")}
                  id="title"
                  placeholder="e.g. New skatepark opens in Ljubljana"
                  className={inputCls}
                />
                <FieldError message={errors.title?.message} />
              </div>
              <div>
                <label htmlFor="description" className={fieldLabel}>
                  Description
                </label>
                <textarea
                  {...register("description")}
                  id="description"
                  rows={8}
                  placeholder="Write the article..."
                  className={`${inputCls} resize-none`}
                />
                <FieldError message={errors.description?.message} />
              </div>
            </div>
          </div>

          <div>
            <SectionLabel>Photo</SectionLabel>

            {preview ? (
              <div>
                <p className="mb-2 text-xs text-white/30">
                  {currentImage ? "New photo (replaces current)" : "To upload"}
                </p>
                <Thumb
                  src={preview}
                  alt="new photo"
                  onRemove={() => setFile(null)}
                />
              </div>
            ) : (
              <>
                {currentImage && (
                  <div className="mb-3">
                    <p className="mb-2 text-xs text-white/30">Current photo</p>
                    <Thumb src={currentImage} alt="current photo" />
                  </div>
                )}

                <Dropzone
                  onDrop={(accepted) => setFile(accepted[0] ?? null)}
                  onDropRejected={() =>
                    toast.error("Only JPEG, PNG or WebP images up to 5 MB")
                  }
                  accept={{
                    "image/jpeg": [],
                    "image/png": [],
                    "image/webp": [],
                  }}
                  maxSize={MAX_BYTES}
                  maxFiles={1}
                  multiple={false}
                >
                  {({ getRootProps, getInputProps, isDragActive }) => (
                    <div
                      {...getRootProps()}
                      className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed p-6 transition-all ${
                        isDragActive
                          ? "border-brand/60 bg-brand/10"
                          : "border-white/10 hover:border-brand/30 hover:bg-white/[0.03]"
                      }`}
                    >
                      <input {...getInputProps()} />
                      <span className="text-center text-xs text-white/30">
                        Drag & drop or click to upload
                        <br />
                        {currentImage
                          ? "Uploading a new photo replaces the current one"
                          : "One photo, up to 5 MB"}
                      </span>
                    </div>
                  )}
                </Dropzone>
              </>
            )}
          </div>

          <div className="mt-2 flex flex-col gap-3">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full cursor-pointer rounded-xl bg-brand py-3 text-sm font-semibold text-black transition-opacity hover:opacity-80 disabled:opacity-40"
            >
              {isSaving
                ? "Saving..."
                : editingArticle
                ? "Save changes"
                : "Publish article"}
            </button>
            {editingArticle && (
              <button
                type="button"
                onClick={cancelEdit}
                className="w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-medium text-secondary-title-color transition-all hover:border-white/20 hover:text-main-title-color"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* List */}
        <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 md:p-8 lg:col-span-3">
          {isLoading && (
            <p className="text-secondary-title-color">Loading...</p>
          )}
          {isError && (
            <p className="text-red-400">Couldn&apos;t load articles.</p>
          )}
          {data && articles.length === 0 && (
            <p className="text-secondary-title-color">No articles yet</p>
          )}

          <ul className="flex flex-col gap-3">
            {articles.map((article) => (
              <li
                key={article.id}
                className={`flex items-start gap-4 rounded-xl border p-4 transition-all ${
                  editingId === article.id
                    ? "border-brand/40 bg-brand/5"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                {article.image && (
                  <Thumb src={article.image} alt={article.title} />
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-main-title-color">
                    {article.title}
                  </h3>
                  <p className="text-xs text-white/30">
                    {new Date(article.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-secondary-title-color">
                    {article.description}
                  </p>

                  <div className="mt-2 flex gap-4 text-sm">
                    <button
                      type="button"
                      onClick={() => handleEdit(article)}
                      className="cursor-pointer text-brand"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() =>
                        confirmingId === article.id
                          ? handleDelete(article.id)
                          : setConfirmingId(article.id)
                      }
                      className="cursor-pointer text-red-400 disabled:opacity-40"
                    >
                      {confirmingId === article.id
                        ? "Confirm delete"
                        : "Delete"}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-secondary-title-color">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className={pageButtonCls}
              >
                Previous
              </button>
              <span>
                {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
                className={pageButtonCls}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
