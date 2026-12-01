"use client";

import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  useCreateRating,
  useFetchAverageRating,
  useFetchUsersVote,
} from "@/src/services/rating-service";
import type { UserType } from "@/src/services/types";

const STARS = [1, 2, 3, 4, 5];

export default function SpotRating({
  user,
  streetId,
}: {
  user?: UserType | null;
  streetId: number;
}) {
  const userId = user?.id;

  const { data: userVote, isLoading: userVoteLoading } = useFetchUsersVote(
    streetId,
    !!userId,
  );
  const { data: averageRating, isLoading: isAverageLoading } =
    useFetchAverageRating(streetId);
  const { mutate: createRating } = useCreateRating();

  const [optimisticValue, setOptimisticValue] = useState<number | null>(null);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  const average = averageRating?.average ?? 0;
  const count = averageRating?.count ?? 0;

  const ratingValue = optimisticValue ?? userVote?.score ?? 0;
  const hasVoted = ratingValue > 0;
  const canInteract = !!userId && !userVoteLoading && !hasVoted;

  const baseDisplayValue = userId ? ratingValue : Math.round(average);
  const displayValue =
    canInteract && hoveredStar !== null ? hoveredStar : baseDisplayValue;

  const handleRatingChange = (score: number) => {
    setOptimisticValue(score);

    createRating(
      { streetId, score },
      { onSettled: () => setOptimisticValue(null) },
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline gap-2">
        <span
          className="font-black text-[#e8ff47]"
          style={{ fontSize: "42px", lineHeight: 1 }}
        >
          {isAverageLoading ? "…" : average > 0 ? average.toFixed(1) : "0"}
        </span>
        <span className="text-xs text-white/40">/ 5</span>
        <span className="ml-1 text-xs text-white/30">
          {isAverageLoading
            ? "…"
            : `(${count} ${count === 1 ? "rating" : "ratings"})`}
        </span>
      </div>

      <div
        className="flex items-center gap-1"
        role="group"
        aria-label="Rate this spot"
      >
        {STARS.map((star, idx) => {
          const lit = star <= displayValue;
          const isHovered =
            canInteract && hoveredStar !== null && star <= hoveredStar;

          return (
            <Tooltip key={star}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                  aria-disabled={!canInteract}
                  onClick={() => canInteract && handleRatingChange(star)}
                  onMouseEnter={() => canInteract && setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(null)}
                  className={`relative text-xl transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff47]/60 ${
                    canInteract
                      ? "cursor-pointer active:scale-90"
                      : "cursor-not-allowed"
                  } ${
                    isHovered
                      ? "-translate-y-0.5 scale-125"
                      : lit
                      ? "scale-110"
                      : "scale-100"
                  }`}
                  style={{
                    transitionDelay: isHovered ? `${idx * 40}ms` : "0ms",
                  }}
                >
                  {lit && (
                    <span
                      className="pointer-events-none absolute inset-0 opacity-60"
                      style={{ color: "#e8ff47", filter: "blur(6px)" }}
                      aria-hidden
                    >
                      ★
                    </span>
                  )}
                  <span
                    className="relative transition-colors duration-200"
                    style={{
                      color: lit ? "#e8ff47" : "rgba(255,255,255,0.15)",
                    }}
                    aria-hidden
                  >
                    {lit ? "★" : "☆"}
                  </span>
                </button>
              </TooltipTrigger>

              <TooltipContent
                side="top"
                className="rounded-lg border border-white/10 bg-[#1a1a1a] px-2.5 py-1.5 text-xs font-medium text-white/70 shadow-xl"
              >
                {!userId
                  ? "Log in to rate this spot"
                  : hasVoted
                  ? `You rated ${ratingValue} / 5`
                  : `Rate ${star} star${star > 1 ? "s" : ""}`}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>

      {hasVoted && (
        <span className="text-[11px] font-medium uppercase tracking-widest text-white/30">
          Your rating: {ratingValue} / 5
        </span>
      )}
    </div>
  );
}
