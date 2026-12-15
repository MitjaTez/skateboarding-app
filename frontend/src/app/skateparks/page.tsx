"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { useFetchSkateparks } from "@/src/services/skatepark-service";
import {
  SURFACE_LABELS,
  SURFACE_TYPES,
  type SurfaceType,
} from "@/src/services/skatepark-types";

import Loader from "@/src/components/loader/Loader";
import SkateparkCard from "@/src/components/cards/SkateparkCard";
import GoTopButton from "@/src/components/buttons/GoTopButton";

type Filter = "all" | SurfaceType;

const FILTERS: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  ...SURFACE_TYPES.map((value) => ({ label: SURFACE_LABELS[value], value })),
];

export default function SkateparksPage() {
  const { data, isLoading, isError } = useFetchSkateparks();
  const [surface, setSurface] = useState<Filter>("all");

  const parks = data ?? [];

  const filteredParks = useMemo(
    () =>
      surface === "all"
        ? parks
        : parks.filter((park) => park.surfaceType === surface),
    [parks, surface],
  );

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center bg-main-background">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center bg-main-background px-4 text-center text-[#e0e0e0]">
        Couldn’t load skateparks. Refresh the page to try again.
      </div>
    );
  }

  return (
    <main className="flex w-full flex-grow flex-col items-center bg-main-background pb-10 pt-20 lg:pb-20">
      <GoTopButton />

      <header className="flex w-full max-w-[1300px] flex-col items-center gap-1 px-3 text-center md:gap-2">
        <h1 className="text-3xl font-semibold text-main-title-color md:text-5xl">
          Skateparks
        </h1>
        <p className="text-sm text-secondary-title-color md:text-lg">
          {filteredParks.length} {filteredParks.length === 1 ? "park" : "parks"}{" "}
          found
        </p>
      </header>

      <div className="w-full max-w-[1300px] px-3 pb-20 pt-6">
        <div
          role="group"
          aria-label="Filter by surface"
          className="-mx-3 mb-6 flex gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FILTERS.map(({ label, value }) => {
            const active = surface === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setSurface(value)}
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

        {filteredParks.length > 0 ? (
          <ul className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2">
            {filteredParks.map((skatepark) => (
              <li key={skatepark.id} className="flex justify-center">
                <SkateparkCard skatepark={skatepark} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-5 text-center">
            <p className="text-xl text-[#e0e0e0] md:text-2xl">
              {surface === "all"
                ? "No skateparks yet"
                : "No skateparks with this surface yet"}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
