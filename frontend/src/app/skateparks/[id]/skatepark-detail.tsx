"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  Banknote,
  Clock,
  ExternalLink,
  Layers,
  Lightbulb,
  MapPin,
  Users,
} from "lucide-react";

import {
  CROWD_LABELS,
  LIGHT_LABELS,
  SURFACE_LABELS,
} from "@/src/services/skatepark-types";
import { useFetchSkateparkById } from "@/src/services/skatepark-service";
import {
  useCreateSkateparkFavorite,
  useDeleteSkateparkFavorite,
  useIsSkateparkFavorite,
} from "@/src/services/skatepark-favorite-service";
import { useAuthContext } from "@/src/context/auth-context";

import { SyncedCarousel } from "@/src/components/carousel/Carousel";
import SpotLocationMap from "@/src/components/street-spots/SpotLocationMap";
import FavoriteButton from "@/src/components/buttons/FavoriteButton";
import { TooltipProvider } from "@/components/ui/tooltip";
import Loader from "@/src/components/loader/Loader";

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

export default function SkateparkDetailPage() {
  const { id } = useParams<{ id: string }>();
  const parkId = Number(id);

  const {
    data: park,
    isLoading,
    error,
  } = useFetchSkateparkById(
    Number.isInteger(parkId) && parkId > 0 ? parkId : undefined,
  );

  const { user } = useAuthContext();
  const { data: serverFaved, isLoading: isStatusLoading } =
    useIsSkateparkFavorite(
      Number.isInteger(parkId) && parkId > 0 ? parkId : undefined,
      !!user,
    );
  const { mutate: addFavorite, isPending: isAdding } =
    useCreateSkateparkFavorite();
  const { mutate: removeFavorite, isPending: isRemoving } =
    useDeleteSkateparkFavorite();
  const [optimisticFaved, setOptimisticFaved] = useState<boolean | null>(null);
  const isFavorited = optimisticFaved ?? serverFaved ?? false;
  const isMutating = isAdding || isRemoving;
  const isFavoriteBusy = isMutating || isStatusLoading;

  const handleToggleFavorite = () => {
    if (!park || !user || isFavoriteBusy) return;
    const next = !isFavorited;
    setOptimisticFaved(next);
    (next ? addFavorite : removeFavorite)(park.id, {
      onSettled: () => setOptimisticFaved(null),
    });
  };

  if (isLoading) {
    return (
      <Centered>
        <Loader />
      </Centered>
    );
  }

  if (error) {
    return <Centered>Couldn’t load this skatepark: {error.message}</Centered>;
  }

  if (!park) {
    return <Centered>Skatepark not found.</Centered>;
  }

  const lat = Number(park.latitude);
  const lng = Number(park.longitude);
  const hasCoords = !isNaN(lat) && !isNaN(lng);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const entryFee = Number(park.entryFee);
  const entryText = entryFee === 0 ? "Free" : `${entryFee.toFixed(2)} €`;

  const details = [
    { label: "Surface", value: SURFACE_LABELS[park.surfaceType], Icon: Layers },
    { label: "Lights", value: LIGHT_LABELS[park.lightType], Icon: Lightbulb },
    { label: "Crowd", value: CROWD_LABELS[park.crowdType], Icon: Users },
    { label: "Entry", value: entryText, Icon: Banknote },
    ...(park.openingHours
      ? [
          {
            label: "Opening hours",
            value: `${park.openingHours} h`,
            Icon: Clock,
          },
        ]
      : []),
  ];

  return (
    <TooltipProvider>
      <main className="min-h-screen w-full bg-[#0f0f0f]">
        <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-24">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_340px]">
            <div
              className={`relative h-full w-full overflow-hidden bg-[#1a1a1a] pb-4 ${card}`}
            >
              {park.images && park.images.length > 0 ? (
                <SyncedCarousel
                  images={park.images.map((img) => ({ url: img.url }))}
                  alt={park.name}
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
              <h1
                className="text-5xl font-black uppercase leading-[0.92] tracking-tight text-white md:text-6xl"
                style={{ fontStretch: "condensed" }}
              >
                {park.name}
              </h1>

              <div className="flex items-center gap-2 text-[13px] text-white/50">
                <MapPin className="h-4 w-4 text-[#ff5c5c]" aria-hidden />
                <span>Slovenija</span>
              </div>

              <div className="flex gap-3">
                <FavoriteButton
                  isFavorited={isFavorited}
                  onToggle={handleToggleFavorite}
                  disabled={!user || isFavoriteBusy}
                  isLoading={isFavoriteBusy}
                  requiresAuth={!user}
                />
              </div>
            </div>
          </div>

          <div className="my-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[10px] uppercase tracking-widest text-white/30">
              Park info
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <dl className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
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

          {park.description && (
            <section className={`${card} mb-10 p-6`}>
              <h2 className={`${label} mb-3`}>Description</h2>
              <p className="whitespace-pre-line text-[15px] leading-relaxed text-white/70">
                {park.description}
              </p>
            </section>
          )}

          <section className={`${card} overflow-hidden`}>
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
              <MapPin className="h-4 w-4 text-[#ff5c5c]" aria-hidden />
              <h2 className="text-sm font-medium text-white/80">Location</h2>
            </div>
            <div className="p-4">
              {hasCoords ? (
                <div className="overflow-hidden rounded-xl">
                  <SpotLocationMap
                    latitude={lat}
                    longitude={lng}
                    name={park.name}
                  />
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-white/30">
                  Location data isn’t available for this park.
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
    </TooltipProvider>
  );
}
