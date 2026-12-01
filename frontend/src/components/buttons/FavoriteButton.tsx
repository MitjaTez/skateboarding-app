"use client";

import { Heart } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface FavoriteButtonProps {
  isFavorited: boolean;
  onToggle: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  requiresAuth?: boolean;
}

export default function FavoriteButton({
  isFavorited,
  onToggle,
  disabled = false,
  isLoading = false,
  requiresAuth = false,
}: FavoriteButtonProps) {
  const inactive = disabled || isLoading;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => !inactive && onToggle()}
          aria-disabled={inactive}
          aria-pressed={isFavorited}
          aria-label={
            isFavorited ? "Remove spot from favorites" : "Add spot to favorites"
          }
          className={`group relative rounded-lg p-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 ${
            inactive ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          }`}
        >
          <Heart
            className={`relative h-6 w-6 transition-all duration-200 ${
              isLoading
                ? "animate-pulse text-slate-400"
                : isFavorited
                ? "scale-105 fill-rose-500 text-rose-500"
                : "text-slate-400 group-hover:scale-105 group-hover:text-rose-400"
            }`}
            strokeWidth={2}
          />
        </button>
      </TooltipTrigger>

      <TooltipContent
        side="top"
        className="rounded-lg border border-white/10 bg-[#1a1a1a] px-2.5 py-1.5 text-xs font-medium text-white/70 shadow-xl"
      >
        {requiresAuth
          ? "Log in to add to favorites"
          : isFavorited
          ? "Remove from favorites"
          : "Save to favorites"}
      </TooltipContent>
    </Tooltip>
  );
}
