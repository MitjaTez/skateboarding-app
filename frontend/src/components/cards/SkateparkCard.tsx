"use client";

import Link from "next/link";
import { IoTimeOutline } from "react-icons/io5";
import {
  CROWD_LABELS,
  LIGHT_LABELS,
  SURFACE_LABELS,
  type Skatepark,
} from "@/src/services/skatepark-types";
import SkateparkFavoriteButton from "../buttons/SkateparkFavoriteButton";

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-secondary-title-color">
    {children}
  </span>
);

const SkateparkCard = ({ skatepark }: { skatepark: Skatepark }) => {
  const {
    id,
    name,
    surfaceType,
    lightType,
    crowdType,
    entryFee,
    openingHours,
    description,
    images,
  } = skatepark;

  return (
    <div className="relative w-full md:max-w-[38rem]">
      <Link href={`/skateparks/${id}`} className="block">
        <div className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1a1a1a] transition-all duration-300 hover:border-accent/30 hover:bg-[#1f1f1f]">
          {images[0] ? (
            <img
              src={images[0].url}
              alt={name}
              className="h-48 w-full object-cover"
            />
          ) : (
            <div className="flex h-48 w-full items-center justify-center bg-white/5 text-sm text-white/30">
              No photo yet
            </div>
          )}

          <div className="p-5">
            <h3 className="mb-3 pr-10 text-lg font-bold leading-tight text-main-title-color transition-colors group-hover:text-accent md:text-xl">
              {name}
            </h3>

            <div className="mb-3 flex flex-wrap gap-2">
              <Tag>{SURFACE_LABELS[surfaceType]}</Tag>
              <Tag>Lights: {LIGHT_LABELS[lightType]}</Tag>
              <Tag>{CROWD_LABELS[crowdType]}</Tag>
              <Tag>{entryFee === 0 ? "Free" : `${entryFee.toFixed(2)} €`}</Tag>
            </div>

            {openingHours && (
              <div className="mb-3 flex items-center gap-2">
                <IoTimeOutline className="shrink-0 text-sm text-white/40" />
                <span className="text-[13px] text-secondary-title-color">
                  {openingHours} h
                </span>
              </div>
            )}

            {description && (
              <p className="line-clamp-2 text-[13px] leading-relaxed text-secondary-title-color">
                {description}
              </p>
            )}
          </div>
        </div>
      </Link>

      <SkateparkFavoriteButton
        skateparkId={id}
        className="absolute right-3 top-3 z-10"
      />
    </div>
  );
};

export default SkateparkCard;
