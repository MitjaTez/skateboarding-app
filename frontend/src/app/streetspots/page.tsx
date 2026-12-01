"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useInView } from "react-intersection-observer";

import { useFetchStreetSpots } from "@/src/services/street-service";
import type { StreetSpot } from "@/src/services/types";

import Loader from "@/src/components/loader/Loader";
import SpotCard from "@/src/components/cards/SpotCard";
import GoTopButton from "@/src/components/buttons/GoTopButton";

const PAGE_SIZE = 10;
const NO_IMAGE = "/images/no-image.png";

const SPOT_TYPES = [
  { label: "All", value: "all" },
  { label: "Stairset", value: "Stairset" },
  { label: "Ledge", value: "Ledge" },
  { label: "Rail", value: "Rail" },
  { label: "Bowl", value: "Bowl" },
  { label: "Flatground", value: "Flatground" },
  { label: "Manual Pad", value: "Manual Pad" },
  { label: "Other", value: "Other" },
];

export default function StreetSpotsPage() {
  const [page, setPage] = useState(1);
  const [spots, setSpots] = useState<StreetSpot[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [type, setType] = useState("all");

  const { data, isLoading, isFetching, isError } = useFetchStreetSpots(
    page,
    PAGE_SIZE,
  );

  const { ref: loadMoreRef, inView } = useInView({ rootMargin: "200px" });

  useEffect(() => {
    if (!data?.data) return;

    setSpots((prev) => {
      if (page === 1) return data.data;
      const seen = new Set(prev.map((spot) => spot.id));
      return [...prev, ...data.data.filter((spot) => !seen.has(spot.id))];
    });

    setHasMore(
      data.totalPages ? page < data.totalPages : data.data.length === PAGE_SIZE,
    );
  }, [data, page]);

  useEffect(() => {
    if (inView && hasMore && !isFetching) setPage((prev) => prev + 1);
  }, [inView, hasMore, isFetching]);

  const filteredSpots = useMemo(() => {
    if (type === "all") return spots;
    return spots.filter(
      (spot) => spot.spotType.toLowerCase() === type.toLowerCase(),
    );
  }, [spots, type]);

  if (isLoading && spots.length === 0) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center bg-main-background">
        <Loader />
      </div>
    );
  }

  if (isError && spots.length === 0) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center bg-main-background px-4 text-center text-[#e0e0e0]">
        Couldn’t load street spots. Refresh the page to try again.
      </div>
    );
  }

  return (
    <main className="flex w-full flex-grow flex-col items-center bg-main-background pb-10 pt-20 lg:pb-20">
      <GoTopButton />

      <header className="flex w-full max-w-[1300px] flex-col items-center gap-1 px-3 text-center md:gap-2">
        <h1 className="text-3xl font-semibold text-main-title-color md:text-5xl">
          Street spots
        </h1>
        <p className="text-sm text-secondary-title-color md:text-lg">
          {filteredSpots.length}
          {hasMore ? "+" : ""} spots found
        </p>
      </header>

      <div className="w-full max-w-[1300px] px-3 pb-20 pt-6">
        <div
          role="group"
          aria-label="Filter by spot type"
          className="-mx-3 mb-6 flex gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SPOT_TYPES.map(({ label, value }) => {
            const active = type === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setType(value)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff47]/60 ${
                  active
                    ? "border-[#e8ff47] bg-[#e8ff47] text-black"
                    : "border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {filteredSpots.length > 0 ? (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSpots.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/streetspots/${item.id}`}
                  className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff47]/60"
                >
                  <SpotCard
                    src={item.images?.[0]?.url || NO_IMAGE}
                    name={item.name}
                    type={item.spotType}
                    id={item.id.toString()}
                  />
                </Link>
              </li>
            ))}
          </ul>
        ) : hasMore ? null : (
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-5 text-center">
            <p className="text-xl text-[#e0e0e0] md:text-2xl">
              No spots of this type yet
            </p>
            <Link
              href="/form"
              className="rounded-xl bg-[#e8ff47] px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Submit a spot
            </Link>
          </div>
        )}

        {hasMore && (
          <div
            ref={loadMoreRef}
            className="flex h-16 w-full items-center justify-center"
          >
            {isFetching && <Loader />}
          </div>
        )}
      </div>
    </main>
  );
}
