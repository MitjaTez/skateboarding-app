"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import {
  Car,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  Tag,
  Users,
} from "lucide-react";

import {
  useCheckInStreetSpot,
  useFetchStreetCheckIns,
  useFetchStreetSpotById,
  useHasCheckedIn,
} from "@/src/services/street-service";
import {
  useCreateFavorite,
  useDeleteFavorite,
  useIsStreetspotFavorite,
} from "@/src/services/street-favorite-service";

import { useAuthContext } from "@/src/context/auth-context";
import { SyncedCarousel } from "@/src/components/carousel/Carousel";
import SpotRating from "@/src/components/rating/Rating";
import SpotLocationMap from "../../../components/street-spots/SpotLocationMap";
import FavoriteButton from "@/src/components/buttons/FavoriteButton";
import Loader from "@/src/components/loader/Loader";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const NO_IMAGE = "/images/no-image.png";

const card = "rounded-2xl border border-white/10 bg-[#1a1a1a]";
const label =
  "text-[10px] font-semibold uppercase tracking-widest text-white/40";

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center bg-[#0f0f0f] px-4 text-center text-white">
      {children}
    </div>
  );
}

export default function StreetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const spotId = Number(id);
  const { user } = useAuthContext();

  const { data: spot, isLoading, error } = useFetchStreetSpotById(spotId);

  // Favorites
  const { data: serverFaved } = useIsStreetspotFavorite(spotId, !!user);
  const { mutate: addFavorite, isPending: isAdding } = useCreateFavorite();
  const { mutate: removeFavorite, isPending: isRemoving } = useDeleteFavorite();
  const [optimisticFaved, setOptimisticFaved] = useState<boolean | null>(null);
  const isFavorited = optimisticFaved ?? serverFaved ?? false;
  const isMutating = isAdding || isRemoving;

  // Check-ins
  const { data: checkIns } = useFetchStreetCheckIns(spotId);
  const { mutate: checkIn, isPending: isCheckingIn } = useCheckInStreetSpot();
  const { data: isCheckedIn = false } = useHasCheckedIn(spotId, !!user);
  const lastCheckIn = checkIns?.[0];

  const handleCheckIn = () => {
    if (!user || isCheckedIn) return;
    checkIn(spotId);
  };

  const handleToggleFavorite = () => {
    if (!spot || !user || isMutating) return;
    const next = !isFavorited;
    setOptimisticFaved(next);

    (next ? addFavorite : removeFavorite)(
      { streetSpotId: spot.id, favorite: next },
      { onSettled: () => setOptimisticFaved(null) },
    );
  };

  if (isLoading) {
    return (
      <Centered>
        <Loader />
      </Centered>
    );
  }

  if (error) {
    return <Centered>Couldn’t load this street spot: {error.message}</Centered>;
  }

  if (!spot) {
    return <Centered>Street spot not found.</Centered>;
  }

  const lat = Number(spot.latitude);
  const lng = Number(spot.longitude);
  const hasCoords = !isNaN(lat) && !isNaN(lng);

  const details = [
    { label: "Best time", value: spot.bestTimeType, Icon: Clock },
    { label: "Parking", value: spot.parkingType, Icon: Car },
    { label: "Pedestrians", value: spot.pedestriansType, Icon: Users },
    { label: "Surface", value: spot.surfaceType, Icon: Layers },
  ];

  const checkInTooltip = !user
    ? "Log in to check in"
    : isCheckedIn
    ? "You’ve already checked in"
    : "Mark that you skated this spot";

  return (
    <TooltipProvider>
      <main className="min-h-screen w-full bg-[#0f0f0f]">
        <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-24">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_340px]">
            <div
              className={`relative h-full w-full overflow-hidden bg-[#1a1a1a] pb-4 ${card}`}
            >
              {spot.images && spot.images.length > 0 ? (
                <SyncedCarousel
                  images={spot.images.map((img) => ({ url: img.url }))}
                  alt={spot.name}
                />
              ) : (
                <img
                  src={NO_IMAGE}
                  alt="No photo available"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              )}
            </div>

            <div className="flex flex-col gap-4">
              {spot.spotType && (
                <div className="flex w-fit items-center gap-1.5 rounded-md border border-[#e8ff47]/25 bg-[#e8ff47]/10 px-3 py-1.5 text-[#e8ff47]">
                  <Tag className="h-3 w-3" aria-hidden />
                  <span className="text-[11px] font-semibold uppercase tracking-widest">
                    {spot.spotType}
                  </span>
                </div>
              )}

              <h1
                className="text-5xl font-black uppercase leading-[0.92] tracking-tight text-white md:text-6xl"
                style={{ fontStretch: "condensed" }}
              >
                {spot.name}
              </h1>

              <div className="flex items-center gap-2 text-[13px] text-white/50">
                <MapPin className="h-4 w-4 text-[#ff5c5c]" aria-hidden />
                <span>Slovenija</span>
              </div>

              <div className={`${card} p-4`}>
                <SpotRating user={user} streetId={spot.id} />
              </div>

              <div className="flex gap-3">
                <FavoriteButton
                  isFavorited={isFavorited}
                  onToggle={handleToggleFavorite}
                  disabled={!user || isMutating}
                  isLoading={isMutating}
                  requiresAuth={!user}
                />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="inline-flex">
                      <button
                        type="button"
                        onClick={handleCheckIn}
                        disabled={!user || isCheckedIn || isCheckingIn}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff47]/60 disabled:cursor-not-allowed ${
                          isCheckedIn
                            ? "border-[#e8ff47]/30 bg-[#e8ff47]/10 text-[#e8ff47]"
                            : "border-white/15 bg-[#1a1a1a] text-white/70 hover:border-[#e8ff47]/30 hover:bg-[#e8ff47]/10 hover:text-[#e8ff47] disabled:opacity-50"
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden />
                        {isCheckedIn
                          ? "Checked in"
                          : isCheckingIn
                          ? "Checking in…"
                          : "Check in"}
                      </button>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="rounded-lg border border-white/10 bg-[#1a1a1a] px-2.5 py-1.5 text-xs font-medium text-white/70 shadow-xl"
                  >
                    {checkInTooltip}
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className={`${card} flex items-center gap-3 px-4 py-3`}>
                {lastCheckIn?.user?.profileImageUrl ? (
                  <img
                    src={lastCheckIn.user.profileImageUrl}
                    alt=""
                    className="h-9 w-9 rounded-full border border-white/10 object-cover"
                  />
                ) : (
                  <div className="h-9 w-9 rounded-full border border-white/10 bg-white/5" />
                )}
                <div className="flex flex-col">
                  <span className={label}>Last skated by</span>
                  <span className="text-sm font-medium text-white">
                    {lastCheckIn?.user?.username ?? "Not skated yet"}
                  </span>
                </div>
                {lastCheckIn && (
                  <span className="ml-auto text-[11px] text-white/30">
                    {new Date(lastCheckIn.createdAt).toLocaleDateString()}
                  </span>
                )}
              </div>

              <div className={`${card} flex items-center gap-3 px-4 py-3`}>
                <img
                  src={spot.createdBy?.profileImageUrl ?? NO_IMAGE}
                  alt=""
                  className="h-9 w-9 rounded-full border border-white/10 object-cover"
                />
                <div className="flex flex-col">
                  <span className={label}>Added by</span>
                  <span className="text-sm font-medium text-white">
                    {spot.createdBy?.username ?? "Deleted user"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="my-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[10px] uppercase tracking-widest text-white/30">
              Spot info
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <dl className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {details.map(({ label: name, value, Icon }) => (
              <div key={name} className={`${card} flex flex-col gap-2 p-4`}>
                <Icon className="h-5 w-5 text-white/40" aria-hidden />
                <dt className={label}>{name}</dt>
                <dd className="text-sm font-medium text-white">
                  {value || "N/A"}
                </dd>
              </div>
            ))}
          </dl>

          {spot.description && (
            <section className={`${card} mb-10 p-6`}>
              <h2 className={`${label} mb-3`}>Description</h2>
              <p className="text-[15px] leading-relaxed text-white/70">
                {spot.description}
              </p>
            </section>
          )}

          <section className={`${card} overflow-hidden`}>
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
              <MapPin className="h-4 w-4 text-[#ff5c5c]" aria-hidden />
              <h2 className="text-sm font-medium text-white/80">Location</h2>
              {hasCoords && (
                <span className="ml-auto font-mono text-[11px] text-white/30">
                  {lat.toFixed(4)}° N, {lng.toFixed(4)}° E
                </span>
              )}
            </div>
            <div className="p-4">
              {hasCoords ? (
                <div className="overflow-hidden rounded-xl">
                  <SpotLocationMap
                    latitude={lat}
                    longitude={lng}
                    name={spot.name}
                  />
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-white/30">
                  Location data isn’t available for this spot.
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
    </TooltipProvider>
  );
}
