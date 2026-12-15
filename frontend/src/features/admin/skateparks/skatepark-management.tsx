"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Eye,
  ImageOff,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

import Loader from "@/src/components/loader/Loader";
import {
  useDeleteSkatepark,
  useFetchSkateparks,
} from "@/src/services/skatepark-service";
import {
  CROWD_LABELS,
  LIGHT_LABELS,
  SURFACE_LABELS,
  type Skatepark,
} from "@/src/services/skatepark-types";
import SkateparkFormPage from "@/src/app/admin-panel/components/skateparks/page";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/30 focus-visible:ring-offset-1";

const formatFee = (fee: number) => (fee === 0 ? "Free" : `${fee.toFixed(2)} €`);

function Drawer({
  title,
  subtitle,
  wide = false,
  onClose,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  wide?: boolean;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-gray-900/40 backdrop-blur-sm sm:items-stretch sm:justify-end"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="skatepark-drawer-title"
        className={`flex max-h-[92vh] w-full flex-col rounded-t-3xl bg-white shadow-2xl sm:max-h-none sm:rounded-none sm:rounded-l-3xl ${
          wide ? "sm:max-w-2xl" : "sm:max-w-md"
        }`}
      >
        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-5 py-4">
          <div className="min-w-0">
            <h2
              id="skatepark-drawer-title"
              className="truncate text-lg font-semibold tracking-tight text-gray-900"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`shrink-0 rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 ${focusRing}`}
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>

        {footer && (
          <footer className="flex shrink-0 gap-2 border-t border-gray-100 px-5 py-4">
            {footer}
          </footer>
        )}
      </aside>
    </div>
  );
}

function ParkCard({
  park,
  isDeleting,
  onView,
  onDelete,
}: {
  park: Skatepark;
  isDeleting: boolean;
  onView: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  const cover = park.images?.[0]?.url;
  const photoCount = park.images?.length ?? 0;

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={() => onView(park.id)}
        aria-label={`View ${park.name}`}
        className={`relative block aspect-[16/10] w-full overflow-hidden bg-gray-100 text-left ${focusRing}`}
      >
        {cover ? (
          <img
            src={cover}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <span className="flex h-full flex-col items-center justify-center gap-1.5 text-gray-400">
            <ImageOff className="h-5 w-5" aria-hidden />
            <span className="text-xs">No photo</span>
          </span>
        )}
        {photoCount > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">
            {photoCount} photos
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-0.5 px-4 pb-3 pt-4">
        <h3 className="truncate text-base font-semibold text-gray-900">
          {park.name}
        </h3>
        <p className="text-xs text-gray-500">
          Park #{park.id} · {SURFACE_LABELS[park.surfaceType]} ·{" "}
          {formatFee(park.entryFee)}
        </p>
      </div>

      <div className="flex items-center gap-2 px-3 pb-3">
        <button
          type="button"
          onClick={() => onView(park.id)}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gray-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700 ${focusRing}`}
        >
          <Eye className="h-4 w-4" aria-hidden />
          Details
        </button>

        <Link
          href={`/skateparks/${park.id}`}
          target="_blank"
          title="Open public page"
          aria-label={`Open public page of ${park.name}`}
          className={`rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 ${focusRing}`}
        >
          <ExternalLink className="h-[18px] w-[18px]" />
        </Link>

        <button
          type="button"
          onClick={() => onDelete(park.id)}
          disabled={isDeleting}
          title="Delete skatepark"
          aria-label={`Delete ${park.name}`}
          className={`rounded-xl p-2 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
        >
          <Trash2 className="h-[18px] w-[18px]" />
        </button>
      </div>
    </li>
  );
}

function ParkDetails({ park }: { park: Skatepark }) {
  const [cover, ...rest] = park.images ?? [];

  const details = [
    { label: "Surface", value: SURFACE_LABELS[park.surfaceType] },
    { label: "Lights", value: LIGHT_LABELS[park.lightType] },
    { label: "Crowd", value: CROWD_LABELS[park.crowdType] },
    { label: "Entry", value: formatFee(park.entryFee) },
    {
      label: "Opening hours",
      value: park.openingHours ? `${park.openingHours} h` : "—",
    },
    { label: "Added", value: new Date(park.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="flex flex-col gap-6">
      {cover && (
        <img
          src={cover.url}
          alt={`${park.name} - main photo`}
          className="aspect-[16/10] w-full rounded-2xl object-cover"
        />
      )}

      {park.description && (
        <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
          {park.description}
        </p>
      )}

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200">
        {details.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-0.5 bg-white p-4">
            <dt className="text-xs text-gray-500">{label}</dt>
            <dd className="text-sm font-medium text-gray-900">{value}</dd>
          </div>
        ))}
      </dl>

      <a
        href={`https://www.google.com/maps/search/?api=1&query=${park.latitude},${park.longitude}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-gray-600 underline underline-offset-2 hover:text-gray-900"
      >
        {park.latitude.toFixed(5)}, {park.longitude.toFixed(5)} · Open in Google
        Maps
      </a>

      {rest.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {rest.map((image, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={image.id}
              src={image.url}
              alt={`${park.name} - photo ${index + 2}`}
              loading="lazy"
              className="aspect-square w-full rounded-xl object-cover"
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white/50 px-4 py-16 text-center text-sm text-gray-500">
      {children}
    </div>
  );
}

export default function SkateparkManagement() {
  const [viewParkId, setViewParkId] = useState<number | undefined>();
  const [isAdding, setIsAdding] = useState(false);
  const [query, setQuery] = useState("");

  const { data, isLoading, isError } = useFetchSkateparks();
  const {
    mutate: deletePark,
    isPending: isDeleting,
    variables: deletingId,
  } = useDeleteSkatepark();

  const parks: Skatepark[] = useMemo(() => data ?? [], [data]);

  const viewPark = useMemo(
    () => parks.find((park) => park.id === viewParkId),
    [parks, viewParkId],
  );

  const visibleParks = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return parks;
    return parks.filter(
      (park) =>
        park.name.toLowerCase().includes(term) ||
        String(park.id).includes(term),
    );
  }, [parks, query]);

  const handleDelete = (id: number) => {
    if (window.confirm("Delete this skatepark? This can't be undone.")) {
      deletePark(id, {
        onSuccess: () =>
          setViewParkId((current) => (current === id ? undefined : current)),
      });
    }
  };

  const closeDetails = () => setViewParkId(undefined);
  const closeAdd = () => setIsAdding(false);

  if (isLoading) {
    return (
      <div className="flex w-full justify-center py-16">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
      >
        Couldn’t load skateparks. Refresh the page to try again.
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or ID"
            aria-label="Search skateparks"
            className="w-full rounded-xl border border-gray-200/80 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
          />
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <span className="text-sm tabular-nums text-gray-500">
            {parks.length} {parks.length === 1 ? "skatepark" : "skateparks"}
          </span>
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className={`flex items-center gap-1.5 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700 ${focusRing}`}
          >
            <Plus className="h-4 w-4" aria-hidden />
            Add skatepark
          </button>
        </div>
      </div>

      {parks.length === 0 ? (
        <EmptyMessage>No skateparks yet. Add the first one.</EmptyMessage>
      ) : visibleParks.length === 0 ? (
        <EmptyMessage>
          No skateparks match your search.
          <button
            type="button"
            onClick={() => setQuery("")}
            className="ml-1 font-medium text-gray-900 underline underline-offset-2"
          >
            Clear search
          </button>
        </EmptyMessage>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleParks.map((park) => (
            <ParkCard
              key={park.id}
              park={park}
              isDeleting={isDeleting && deletingId === park.id}
              onView={setViewParkId}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      {viewParkId !== undefined && (
        <Drawer
          title={viewPark?.name ?? "Skatepark"}
          subtitle={viewPark ? `Park #${viewPark.id}` : undefined}
          onClose={closeDetails}
          footer={
            viewPark && (
              <>
                <Link
                  href={`/skateparks/${viewPark.id}`}
                  target="_blank"
                  className={`flex-1 rounded-xl border border-gray-200 bg-white py-2.5 text-center text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 ${focusRing}`}
                >
                  Public page
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(viewPark.id)}
                  disabled={isDeleting && deletingId === viewPark.id}
                  className={`flex-1 rounded-xl bg-red-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
                >
                  {isDeleting && deletingId === viewPark.id
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </>
            )
          }
        >
          {viewPark ? (
            <ParkDetails park={viewPark} />
          ) : (
            <p className="py-8 text-center text-sm text-gray-500">
              This skatepark could not be loaded.
            </p>
          )}
        </Drawer>
      )}

      {isAdding && (
        <Drawer title="Add skatepark" wide onClose={closeAdd}>
          <SkateparkFormPage />
        </Drawer>
      )}
    </div>
  );
}
