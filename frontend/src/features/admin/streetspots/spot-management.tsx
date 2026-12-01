"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Eye, ImageOff, Search, Trash2, X } from "lucide-react";

import {
  useFetchAllStreetSpotsAdmin,
  useApproveStreetSpot,
  useDeclineStreetSpot,
  useDeleteStreetSpot,
} from "../../../services/street-service";
import { StreetSpot } from "@/src/services/types";
import Loader from "@/src/components/loader/Loader";

type SpotStatus = "PENDING" | "APPROVED" | "REJECTED";
type StatusFilter = "ALL" | SpotStatus;

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
];

const normalizeStatus = (status: string): SpotStatus =>
  status === "APPROVED" || status === "REJECTED" ? status : "PENDING";

const STATUS_META: Record<
  SpotStatus,
  { label: string; badge: string; dot: string }
> = {
  APPROVED: {
    label: "Approved",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
    dot: "bg-emerald-500",
  },
  REJECTED: {
    label: "Rejected",
    badge: "bg-red-50 text-red-700 ring-red-600/15",
    dot: "bg-red-500",
  },
  PENDING: {
    label: "Pending",
    badge: "bg-amber-50 text-amber-700 ring-amber-600/15",
    dot: "bg-amber-500",
  },
};

const STATUS_ORDER: Record<SpotStatus, number> = {
  PENDING: 0,
  REJECTED: 1,
  APPROVED: 2,
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/30 focus-visible:ring-offset-1";

function StatusBadge({ status }: { status: string }) {
  const meta = STATUS_META[normalizeStatus(status)];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${meta.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden />
      {meta.label}
    </span>
  );
}

type ActionHandlers = {
  onView: (id: number) => void;
  onApprove: (id: number) => void;
  onDecline: (id: number) => void;
  onDelete: (id: number) => void;
};

function SpotCard({
  spot,
  onView,
  onApprove,
  onDecline,
  onDelete,
}: { spot: StreetSpot } & ActionHandlers) {
  const status = normalizeStatus(spot.status);
  const cover = spot.images?.[0]?.url;
  const photoCount = spot.images?.length ?? 0;

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={() => onView(spot.id)}
        aria-label={`View ${spot.name}`}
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
        <span className="absolute left-3 top-3 rounded-full bg-white/90 backdrop-blur">
          <StatusBadge status={spot.status} />
        </span>
        {photoCount > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">
            {photoCount} photos
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-0.5 px-4 pb-3 pt-4">
        <h3 className="truncate text-base font-semibold text-gray-900">
          {spot.name}
        </h3>
        <p className="text-xs text-gray-500">Spot #{spot.id}</p>
      </div>

      <div className="flex items-center gap-2 px-3 pb-3">
        <button
          type="button"
          onClick={() => onApprove(spot.id)}
          disabled={status === "APPROVED"}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gray-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 ${focusRing}`}
        >
          <Check className="h-4 w-4" aria-hidden />
          Approve
        </button>

        <button
          type="button"
          onClick={() => onDecline(spot.id)}
          disabled={status === "REJECTED"}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300 disabled:hover:border-gray-200 disabled:hover:bg-white ${focusRing}`}
        >
          <X className="h-4 w-4" aria-hidden />
          Decline
        </button>

        <button
          type="button"
          onClick={() => onView(spot.id)}
          title="View details"
          aria-label={`View ${spot.name}`}
          className={`rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 ${focusRing}`}
        >
          <Eye className="h-[18px] w-[18px]" />
        </button>

        <button
          type="button"
          onClick={() => onDelete(spot.id)}
          title="Delete spot"
          aria-label={`Delete ${spot.name}`}
          className={`rounded-xl p-2 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 ${focusRing}`}
        >
          <Trash2 className="h-[18px] w-[18px]" />
        </button>
      </div>
    </li>
  );
}

function SpotDrawer({
  spot,
  onClose,
  onApprove,
  onDecline,
}: {
  spot: StreetSpot | undefined;
  onClose: () => void;
  onApprove: (id: number) => void;
  onDecline: (id: number) => void;
}) {
  const status = spot ? normalizeStatus(spot.status) : undefined;
  const [cover, ...rest] = spot?.images ?? [];

  const details = spot
    ? [
        { label: "Type", value: spot.spotType },
        { label: "Best time", value: spot.bestTimeType },
        { label: "Parking", value: spot.parkingType },
        { label: "Surface", value: spot.surfaceType },
      ]
    : [];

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
        aria-labelledby="spot-drawer-title"
        className="flex max-h-[92vh] w-full flex-col rounded-t-3xl bg-white shadow-2xl sm:max-h-none sm:max-w-md sm:rounded-none sm:rounded-l-3xl"
      >
        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-5 py-4">
          <div className="min-w-0">
            <h2
              id="spot-drawer-title"
              className="truncate text-lg font-semibold tracking-tight text-gray-900"
            >
              {spot?.name ?? "Street spot"}
            </h2>
            {spot && (
              <div className="mt-2 flex items-center gap-2">
                <StatusBadge status={spot.status} />
                <span className="text-xs text-gray-500">Spot #{spot.id}</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className={`shrink-0 rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 ${focusRing}`}
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto p-5">
          {!spot ? (
            <p className="py-8 text-center text-sm text-gray-500">
              This street spot could not be loaded.
            </p>
          ) : (
            <div className="flex flex-col gap-6">
              {cover && (
                <img
                  src={cover.url}
                  alt={`${spot.name} - main photo`}
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              )}

              {spot.description && (
                <p className="text-sm leading-relaxed text-gray-600">
                  {spot.description}
                </p>
              )}

              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200">
                {details.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex flex-col gap-0.5 bg-white p-4"
                  >
                    <dt className="text-xs text-gray-500">{label}</dt>
                    <dd className="text-sm font-medium text-gray-900">
                      {value ?? "—"}
                    </dd>
                  </div>
                ))}
              </dl>

              {rest.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {rest.map((image, index) => (
                    <img
                      key={image.id ?? image.url}
                      src={image.url}
                      alt={`${spot.name} - photo ${index + 2}`}
                      loading="lazy"
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {spot && (
          <footer className="flex shrink-0 gap-2 border-t border-gray-100 px-5 py-4">
            <button
              type="button"
              onClick={() => {
                onDecline(spot.id);
                onClose();
              }}
              disabled={status === "REJECTED"}
              className={`flex-1 rounded-xl border border-gray-200 bg-white py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300 disabled:hover:bg-white ${focusRing}`}
            >
              Decline
            </button>

            <button
              type="button"
              onClick={() => {
                onApprove(spot.id);
                onClose();
              }}
              disabled={status === "APPROVED"}
              className={`flex-1 rounded-xl bg-gray-900 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 ${focusRing}`}
            >
              Approve
            </button>
          </footer>
        )}
      </aside>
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

export default function SpotManagement() {
  const [viewSpotId, setViewSpotId] = useState<number | undefined>();
  const [filter, setFilter] = useState<StatusFilter>("ALL");
  const [query, setQuery] = useState("");

  const { data: spotsData, isLoading, isError } = useFetchAllStreetSpotsAdmin();

  const { mutate: approve } = useApproveStreetSpot();
  const { mutate: decline } = useDeclineStreetSpot();
  const { mutate: deleteStreet } = useDeleteStreetSpot();

  const spots: StreetSpot[] = useMemo(() => spotsData?.data ?? [], [spotsData]);

  const viewSpot = useMemo(
    () => spots.find((spot) => spot.id === viewSpotId),
    [spots, viewSpotId],
  );

  const counts = useMemo(() => {
    const result: Record<StatusFilter, number> = {
      ALL: spots.length,
      PENDING: 0,
      APPROVED: 0,
      REJECTED: 0,
    };
    for (const spot of spots) result[normalizeStatus(spot.status)] += 1;
    return result;
  }, [spots]);

  const visibleSpots = useMemo(() => {
    const term = query.trim().toLowerCase();
    return spots
      .filter((spot) => {
        const matchesFilter =
          filter === "ALL" || normalizeStatus(spot.status) === filter;
        const matchesQuery =
          !term ||
          spot.name.toLowerCase().includes(term) ||
          String(spot.id).includes(term);
        return matchesFilter && matchesQuery;
      })
      .sort(
        (a, b) =>
          STATUS_ORDER[normalizeStatus(a.status)] -
            STATUS_ORDER[normalizeStatus(b.status)] || b.id - a.id,
      );
  }, [spots, filter, query]);

  const handleDelete = (id: number) => {
    if (window.confirm("Delete this street spot? This can't be undone.")) {
      deleteStreet(id);
    }
  };

  const closeDrawer = () => setViewSpotId(undefined);

  useEffect(() => {
    if (viewSpotId === undefined) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setViewSpotId(undefined);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [viewSpotId]);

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
        Couldn’t load street spots. Refresh the page to try again.
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter by status"
          className="flex w-full gap-1 overflow-x-auto rounded-xl border border-gray-200/80 bg-white p-1 shadow-sm [scrollbar-width:none] lg:w-auto [&::-webkit-scrollbar]:hidden"
        >
          {FILTERS.map(({ value, label }) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(value)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${focusRing} ${
                  active
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {label}
                <span
                  className={`rounded-full px-1.5 text-xs tabular-nums ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {counts[value]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or ID"
            aria-label="Search street spots"
            className="w-full rounded-xl border border-gray-200/80 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
          />
        </div>
      </div>

      {spots.length === 0 ? (
        <EmptyMessage>No street spots have been submitted yet.</EmptyMessage>
      ) : visibleSpots.length === 0 ? (
        <EmptyMessage>
          No spots match your filters.
          <button
            type="button"
            onClick={() => {
              setFilter("ALL");
              setQuery("");
            }}
            className="ml-1 font-medium text-gray-900 underline underline-offset-2"
          >
            Clear filters
          </button>
        </EmptyMessage>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleSpots.map((spot) => (
            <SpotCard
              key={spot.id}
              spot={spot}
              onView={setViewSpotId}
              onApprove={approve}
              onDecline={decline}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      {viewSpotId !== undefined && (
        <SpotDrawer
          spot={viewSpot}
          onClose={closeDrawer}
          onApprove={approve}
          onDecline={decline}
        />
      )}
    </div>
  );
}
