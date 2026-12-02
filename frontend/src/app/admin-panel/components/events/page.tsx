"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MdCheck, MdClose, MdDelete, MdEdit } from "react-icons/md";
import {
  useCreateEvent,
  useDeleteEvent,
  useEditEvent,
  useFetchEvents,
} from "../../../../services/event-service";
import type { EventItem } from "@/src/services/types";

const validator = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title is too long"),
  date: z
    .string()
    .min(1, "Date is required")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
  description: z.string().min(1, "Description is required"),
});

type FormFields = z.infer<typeof validator>;

const EMPTY: FormFields = { title: "", date: "", description: "" };

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Split the string instead of using Date, so timezones can't shift the day
const parseDate = (value: string) => {
  const [year, month, day] = value.split("-");
  return { year, month: MONTHS[Number(month) - 1] ?? "", day: Number(day) };
};

const todayString = () => {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${mm}-${dd}`;
};

const fieldLabel = "mb-1 block text-sm text-secondary-title-color";
const inputCls =
  "w-full rounded-xl border border-white/10 px-3 py-2 text-sm text-main-title-color placeholder:text-white/20 focus:border-brand/40 focus:outline-none transition-colors [color-scheme:dark]";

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

export default function EventForm() {
  const { mutate: createEvent, isPending: isCreating } = useCreateEvent();
  const { mutate: editEvent, isPending: isEditing } = useEditEvent();
  const { mutate: deleteEvent, isPending: isDeleting } = useDeleteEvent();
  const { data: events, isLoading, isError } = useFetchEvents();

  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [confirmingId, setConfirmingId] = useState<number | null>(null);
  const isSaving = isCreating || isEditing;
  const today = todayString();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormFields>({
    resolver: zodResolver(validator),
    defaultValues: EMPTY,
  });

  const cancelEdit = () => {
    setEditingEvent(null);
    reset(EMPTY);
  };

  const handleEdit = (event: EventItem) => {
    setConfirmingId(null);
    setEditingEvent(event);
    reset({
      title: event.title ?? "",
      date: event.date,
      description: event.description,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: number) => {
    deleteEvent(id, {
      onSuccess: () => {
        setConfirmingId(null);
        if (editingEvent?.id === id) cancelEdit();
      },
    });
  };

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    if (editingEvent) {
      editEvent({ id: editingEvent.id, ...data }, { onSuccess: cancelEdit });
    } else {
      createEvent(data, { onSuccess: () => reset(EMPTY) });
    }
  };

  return (
    <div className="flex justify-center px-3 pb-16 pt-8">
      <div className="grid w-full max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={`flex flex-col gap-6 self-start rounded-2xl border bg-[#1a1a1a] p-5 transition-colors md:p-8 lg:sticky lg:top-6 lg:col-span-2 ${
            editingEvent ? "border-brand/40" : "border-white/10"
          }`}
        >
          <div className="pb-2 text-center">
            <h1 className="text-[24px] text-main-title-color">
              {editingEvent ? "Edit event" : "Add an event"}
            </h1>
            <p className="mt-1 text-sm text-secondary-title-color">
              {editingEvent
                ? "Update the details and save your changes"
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
                  placeholder="e.g. Summer Skate Jam"
                  className={inputCls}
                />
                <FieldError message={errors.title?.message} />
              </div>
              <div>
                <label htmlFor="date" className={fieldLabel}>
                  Date
                </label>
                <input
                  type="date"
                  {...register("date")}
                  id="date"
                  className={inputCls}
                />
                <FieldError message={errors.date?.message} />
              </div>
            </div>
          </div>

          <div>
            <SectionLabel>Details</SectionLabel>
            <label htmlFor="description" className={fieldLabel}>
              Description
            </label>
            <textarea
              {...register("description")}
              id="description"
              rows={5}
              placeholder="Tell people what this event is about..."
              className={`${inputCls} resize-none`}
            />
            <FieldError message={errors.description?.message} />
          </div>

          <div className="mt-2 flex flex-col gap-3">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full cursor-pointer rounded-xl bg-brand py-3 text-sm font-semibold text-black transition-opacity hover:opacity-80 disabled:opacity-40"
            >
              {isSaving
                ? "Saving..."
                : editingEvent
                ? "Save changes"
                : "Create event"}
            </button>
            {editingEvent && (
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

        <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 md:p-8 lg:col-span-3">
          <SectionLabel>
            Events{events ? ` (${events.length})` : ""}
          </SectionLabel>

          {isLoading && (
            <div className="flex flex-col gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-20 animate-pulse rounded-xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          )}

          {isError && (
            <p className="py-8 text-center text-sm text-red-400">
              Failed to load events. Try refreshing the page.
            </p>
          )}

          {events && events.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-2xl">
                📅
              </div>
              <p className="text-secondary-title-color">No events yet</p>
              <p className="text-xs text-white/30">
                Created events will show up here
              </p>
            </div>
          )}

          {events && events.length > 0 && (
            <ul className="flex flex-col gap-3">
              {events.map((event) => {
                const { month, day, year } = parseDate(event.date);
                const isPast = event.date < today;
                const isBeingEdited = editingEvent?.id === event.id;
                const isConfirming = confirmingId === event.id;

                return (
                  <li
                    key={event.id}
                    className={`flex items-start gap-4 rounded-xl border p-4 transition-all ${
                      isBeingEdited
                        ? "border-brand/40 bg-brand/5"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    } ${isPast && !isBeingEdited ? "opacity-60" : ""}`}
                  >
                    <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-brand/25 bg-brand/10">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-brand">
                        {month}
                      </span>
                      <span className="text-lg font-semibold leading-none text-main-title-color">
                        {day}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-semibold text-main-title-color">
                          {event.title ?? "Untitled event"}
                        </h3>
                        {isPast && (
                          <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/40">
                            Past
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-white/30">{year}</p>
                      <p className="mt-1 line-clamp-2 text-sm text-secondary-title-color">
                        {event.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      {isConfirming ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDelete(event.id)}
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
                          <button
                            type="button"
                            onClick={() => handleEdit(event)}
                            title="Edit event"
                            aria-label="Edit event"
                            className="cursor-pointer rounded-lg p-2 text-white/40 transition-colors hover:bg-brand/10 hover:text-brand"
                          >
                            <MdEdit className="text-lg" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmingId(event.id)}
                            title="Delete event"
                            aria-label="Delete event"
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
