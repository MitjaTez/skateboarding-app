"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Dropzone from "react-dropzone";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  MdCheck,
  MdClose,
  MdDelete,
  MdEdit,
  MdVisibility,
} from "react-icons/md";
import {
  useCreateArticle,
  useDeleteArticle,
  useDeleteArticleImage,
  useEditArticle,
  useFetchArticles,
} from "@/src/services/article-service";

const MAX_IMAGES = 4;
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
  disabled,
}: {
  src: string;
  alt: string;
  onRemove: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-white/10">
      <button
        type="button"
        onClick={onRemove}
        disabled={disabled}
        aria-label="Remove image"
        className="absolute right-0.5 top-0.5 z-10 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/70 text-xs text-white hover:bg-black disabled:opacity-40"
      >
        ×
      </button>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}

export default function ArticleManagement() {
  const { mutate: createArticle, isPending: isCreating } = useCreateArticle();
  const { mutate: editArticle, isPending: isEditing } = useEditArticle();
  const { mutate: deleteArticle, isPending: isDeleting } = useDeleteArticle();
  const { mutate: deleteImage, isPending: isRemovingImage } =
    useDeleteArticleImage();
  const { data: articles, isLoading, isError } = useFetchArticles();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [confirmingId, setConfirmingId] = useState<number | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const isSaving = isCreating || isEditing;

  const editingArticle = articles?.find((a) => a.id === editingId) ?? null;
  const existingImages = editingArticle?.images ?? [];
  const remainingSlots = MAX_IMAGES - existingImages.length - files.length;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormFields>({
    resolver: zodResolver(validator),
    defaultValues: EMPTY,
  });

  const previews = useMemo(
    () => files.map((file) => URL.createObjectURL(file)),
    [files],
  );
  useEffect(
    () => () => previews.forEach((url) => URL.revokeObjectURL(url)),
    [previews],
  );

  const cancelEdit = () => {
    setEditingId(null);
    setFiles([]);
    reset(EMPTY);
  };

  const handleEdit = (id: number, title: string, description: string) => {
    setConfirmingId(null);
    setEditingId(id);
    setFiles([]);
    reset({ title, description });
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

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    if (editingArticle) {
      editArticle(
        { id: editingArticle.id, ...data, images: files },
        { onSuccess: cancelEdit },
      );
    } else {
      createArticle(
        { ...data, images: files },
        {
          onSuccess: () => {
            reset(EMPTY);
            setFiles([]);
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
                ? "Update the details, or add and remove photos"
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
            <SectionLabel>Photos</SectionLabel>

            {existingImages.length > 0 && (
              <div className="mb-3">
                <p className="mb-2 text-xs text-white/30">Current photos</p>
                <div className="flex flex-wrap gap-2">
                  {existingImages.map((image, index) => (
                    <Thumb
                      key={image.id}
                      src={image.url}
                      alt={`photo ${index + 1}`}
                      disabled={isRemovingImage}
                      onRemove={() =>
                        editingArticle &&
                        deleteImage({
                          articleId: editingArticle.id,
                          imageId: image.id,
                        })
                      }
                    />
                  ))}
                </div>
              </div>
            )}

            {remainingSlots > 0 ? (
              <Dropzone
                onDrop={(accepted) =>
                  setFiles((prev) =>
                    [...prev, ...accepted].slice(
                      0,
                      MAX_IMAGES - existingImages.length,
                    ),
                  )
                }
                onDropRejected={() =>
                  toast.error("Only JPEG, PNG or WebP images up to 5 MB")
                }
                accept={{
                  "image/jpeg": [],
                  "image/png": [],
                  "image/webp": [],
                }}
                maxSize={MAX_BYTES}
                maxFiles={remainingSlots}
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
                      {remainingSlots} of {MAX_IMAGES} slots left, 5 MB each
                    </span>
                  </div>
                )}
              </Dropzone>
            ) : (
              <p className="text-xs text-white/30">
                Maximum of {MAX_IMAGES} images reached.
              </p>
            )}

            {files.length > 0 && (
              <div className="mt-3">
                <p className="mb-2 text-xs text-white/30">To upload</p>
                <div className="flex flex-wrap gap-2">
                  {previews.map((url, index) => (
                    <Thumb
                      key={url}
                      src={url}
                      alt={`new photo ${index + 1}`}
                      onRemove={() =>
                        setFiles((prev) => prev.filter((_, i) => i !== index))
                      }
                    />
                  ))}
                </div>
              </div>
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
          <SectionLabel>
            Articles{articles ? ` (${articles.length})` : ""}
          </SectionLabel>

          {isLoading && (
            <div className="flex flex-col gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          )}

          {isError && (
            <p className="py-8 text-center text-sm text-red-400">
              Failed to load articles. Try refreshing the page.
            </p>
          )}

          {articles && articles.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-2xl">
                📰
              </div>
              <p className="text-secondary-title-color">No articles yet</p>
              <p className="text-xs text-white/30">
                Published articles will show up here
              </p>
            </div>
          )}

          {articles && articles.length > 0 && (
            <ul className="flex flex-col gap-3">
              {articles.map((article) => {
                const cover = article.images[0]?.url;
                const isBeingEdited = editingId === article.id;
                const isConfirming = confirmingId === article.id;

                return (
                  <li
                    key={article.id}
                    className={`flex items-start gap-4 rounded-xl border p-4 transition-all ${
                      isBeingEdited
                        ? "border-brand/40 bg-brand/5"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    {/* Cover */}
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#141414] text-xl">
                      {cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cover}
                          alt={article.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        "📰"
                      )}
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-main-title-color">
                        {article.title}
                      </h3>
                      <p className="text-xs text-white/30">
                        {new Date(article.createdAt).toLocaleDateString(
                          "en-US",
                          { year: "numeric", month: "short", day: "numeric" },
                        )}
                        {" · "}
                        {article.images.length}{" "}
                        {article.images.length === 1 ? "photo" : "photos"}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm text-secondary-title-color">
                        {article.description}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex shrink-0 items-center gap-1">
                      {isConfirming ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDelete(article.id)}
                            disabled={isDeleting}
                            title="Confirm delete"
                            aria-label="Confirm delete"
                            className="cursor-pointer rounded-lg p-2 text-red-400 transition-colors hover:bg-red-500/10 disabled:opacity-40"
                          >
                            <MdCheck className="text-lg" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmingId(null)}
                            title="Cancel"
                            aria-label="Cancel delete"
                            className="cursor-pointer rounded-lg p-2 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            <MdClose className="text-lg" />
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href={`/news/${article.id}`}
                            title="View article"
                            aria-label="View article"
                            className="rounded-lg p-2 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            <MdVisibility className="text-lg" />
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              handleEdit(
                                article.id,
                                article.title,
                                article.description,
                              )
                            }
                            title="Edit article"
                            aria-label="Edit article"
                            className="cursor-pointer rounded-lg p-2 text-white/40 transition-colors hover:bg-brand/10 hover:text-brand"
                          >
                            <MdEdit className="text-lg" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmingId(article.id)}
                            title="Delete article"
                            aria-label="Delete article"
                            className="cursor-pointer rounded-lg p-2 text-white/40 transition-colors hover:bg-red-500/10 hover:text-red-400"
                          >
                            <MdDelete className="text-lg" />
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
