"use client";

import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { IoTimeOutline } from "react-icons/io5";
import { isShopOpen } from "@/src/lib/isShopOpen";

export interface Shop {
  id: number;
  name: string;
  location: string;
  openingHours: string;
  imageUrl?: string;
  description?: string;
  url: string;
}

type ShopCardProps = Omit<Shop, "id" | "imageUrl">;

const ShopCard = ({
  name,
  location,
  openingHours,
  description,
  url,
}: ShopCardProps) => {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setIsOpen(isShopOpen(openingHours));
    update();
    const id = setInterval(update, 60_000); // keep the badge fresh
    return () => clearInterval(id);
  }, [openingHours]);

  const card = (
    <div className="group relative w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1a1a1a] p-5 transition-all duration-300 hover:border-accent/30 hover:bg-[#1f1f1f]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold leading-tight text-main-title-color transition-colors group-hover:text-accent md:text-xl">
          {name}
        </h3>

        {isOpen === null ? (
          <div className="h-7 w-20 shrink-0 animate-pulse rounded-full bg-white/10" />
        ) : (
          <div
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 ${
              isOpen
                ? "border-green-500/25 bg-green-500/10 text-green-400"
                : "border-red-500/25 bg-red-500/10 text-red-400"
            }`}
          >
            <div
              className={`h-1.5 w-1.5 rounded-full ${
                isOpen ? "bg-green-400" : "bg-red-400"
              }`}
            />
            <span className="text-[11px] font-semibold uppercase tracking-widest">
              {isOpen ? "Open" : "Closed"}
            </span>
          </div>
        )}
      </div>

      <div className="mb-3 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="shrink-0 text-xs text-[#ff5c5c]" />
          <span className="text-[13px] text-secondary-title-color">
            {location}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <IoTimeOutline className="shrink-0 text-sm text-white/40" />
          <span className="text-[13px] text-secondary-title-color">
            {openingHours}
          </span>
        </div>
      </div>

      {description && (
        <>
          <div className="mb-3 h-px w-full bg-white/[0.06]" />
          <p className="line-clamp-2 text-[13px] leading-relaxed text-secondary-title-color">
            {description}
          </p>
        </>
      )}
    </div>
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full md:max-w-[38rem]"
    >
      {card}
    </a>
  );
};

export default ShopCard;
