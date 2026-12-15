"use client";

import { useAuthContext } from "@/src/context/auth-context";
import {
  useCreateSkateparkFavorite,
  useDeleteSkateparkFavorite,
  useIsSkateparkFavorite,
} from "@/src/services/skatepark-favorite-service";
import { FaHeart, FaRegHeart } from "react-icons/fa";

interface SkateparkFavoriteButtonProps {
  skateparkId: number;
  className?: string;
}

const SkateparkFavoriteButton = ({
  skateparkId,
  className = "",
}: SkateparkFavoriteButtonProps) => {
  const { user } = useAuthContext();
  const isLoggedIn = !!user;

  const { data: isFavorite = false } = useIsSkateparkFavorite(
    skateparkId,
    isLoggedIn,
  );
  const addFavorite = useCreateSkateparkFavorite();
  const removeFavorite = useDeleteSkateparkFavorite();
  const isBusy = addFavorite.isPending || removeFavorite.isPending;

  if (!isLoggedIn) return null;

  return (
    <button
      type="button"
      onClick={() =>
        isFavorite
          ? removeFavorite.mutate(skateparkId)
          : addFavorite.mutate(skateparkId)
      }
      disabled={isBusy}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-lg backdrop-blur transition-colors hover:bg-black/80 disabled:opacity-60 ${className}`}
    >
      {isFavorite ? (
        <FaHeart className="text-[#ff5c5c]" />
      ) : (
        <FaRegHeart className="text-white" />
      )}
    </button>
  );
};

export default SkateparkFavoriteButton;
