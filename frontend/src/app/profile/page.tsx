"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Settings } from "lucide-react";
import { useAuthContext } from "../../context/auth-context";
import EditProfile from "../../components/profile/EditProfile";
import ConfirmModal from "../../components/profile/ConfirmModal";
import LoginRequired from "@/src/components/auth/LoginRequired";
import { motion } from "framer-motion";
import Loader from "@/src/components/loader/Loader";
import { useFetchSkateparkFavorites } from "@/src/services/skatepark-service";
import { useFetchUserFavorites } from "@/src/services/street-favorite-service";
import { FavoritesGrid, FavoriteItem } from "./favorites-grid/FavoriteGrid";
import { PaginationControls } from "@/src/components/pagination/PaginationControlls";

type MainTab = "favorites" | "videos";
type FavTab = "skateparks" | "streetspots";

const LIMIT = 6;

export default function ProfilePage() {
  const { user, isLoading, deleteProfile } = useAuthContext();
  const [mainTab, setMainTab] = useState<MainTab>("favorites");
  const [favTab, setFavTab] = useState<FavTab>("streetspots");
  const [parkPage, setParkPage] = useState(1);
  const [streetPage, setStreetPage] = useState(1);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  const parkFavs = useFetchSkateparkFavorites(
    { limit: LIMIT, offset: (parkPage - 1) * LIMIT },
    mainTab === "favorites" && favTab === "skateparks",
  );
  const streetFavs = useFetchUserFavorites(
    { limit: LIMIT, offset: (streetPage - 1) * LIMIT },
    mainTab === "favorites" && favTab === "streetspots",
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(e.target as Node)
      ) {
        setSettingsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const parkItems: FavoriteItem[] = (parkFavs.data?.data ?? []).map((f) => ({
    id: f.skatepark.id,
    name: f.skatepark.name,
    imageUrl: f.skatepark.images?.[0]?.url,
  }));

  const streetItems: FavoriteItem[] = (streetFavs.data?.data ?? []).map(
    (f) => ({
      id: f.streetSpot.id,
      name: f.streetSpot.name,
      imageUrl: f.streetSpot.images?.[0]?.url,
    }),
  );

  const parkTotalPages = Math.ceil((parkFavs.data?.total ?? 0) / LIMIT);
  const streetTotalPages = Math.ceil((streetFavs.data?.total ?? 0) / LIMIT);

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader size={50} />
      </div>
    );
  }

  if (!user) {
    return (
      <LoginRequired
        title="Sign in to see your profile"
        redirectTo="/profile"
      />
    );
  }

  const avatar =
    !imageError && user.profileImage
      ? user.profileImage
      : "/avatar-default.jpg";

  return (
    <div className="mx-auto mt-16 flex w-full max-w-xl flex-col items-center px-4 pb-16">
      <div className="relative flex w-full justify-center">
        <div className="relative">
          <img
            src={avatar}
            alt={user.username}
            onError={() => setImageError(true)}
            className="h-28 w-28 rounded-full border-2 border-white/10 object-cover shadow-xl md:h-32 md:w-32"
          />
          <div className="absolute inset-0 rounded-full ring-2 ring-brand/30" />
        </div>

        <div ref={settingsRef} className="absolute bottom-0 right-0">
          <button
            onClick={() => setSettingsOpen((p) => !p)}
            aria-label="Settings"
            className="cursor-pointer rounded-full border border-white/10 bg-[#1a1a1a] p-2 text-white/50 transition-colors hover:text-white"
          >
            <Settings className="h-5 w-5" />
          </button>

          {settingsOpen && (
            <div className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a] shadow-xl">
              <button
                onClick={() => {
                  setIsEditOpen(true);
                  setSettingsOpen(false);
                }}
                className="w-full cursor-pointer px-4 py-3 text-left text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                Edit Profile
              </button>
              <div className="border-t border-white/10" />
              <button
                onClick={() => {
                  setIsDeleteOpen(true);
                  setSettingsOpen(false);
                }}
                className="w-full cursor-pointer px-4 py-3 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10"
              >
                Delete Profile
              </button>
            </div>
          )}
        </div>
      </div>

      <EditProfile open={isEditOpen} setOpen={setIsEditOpen} />

      <h1 className="mt-5 text-2xl font-black uppercase tracking-tight text-main-title-color md:text-3xl">
        {user.username}
      </h1>

      <div className="mt-4 flex gap-6 text-center">
        {[
          { label: "Age", value: user.age },
          { label: "Hometown", value: user.hometown },
          { label: "Stance", value: user.stance },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-2.5"
          >
            <span className="text-[10px] font-semibold uppercase tracking-widest text-white/30">
              {label}
            </span>
            <span className="text-sm font-medium text-main-title-color">
              {value ?? "—"}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex w-full items-center gap-1 rounded-xl border border-white/10 bg-[#1a1a1a] p-1">
        {(["favorites"] as MainTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setMainTab(tab)}
            className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-200 ${
              mainTab === tab
                ? "text-brand"
                : "text-white/45 hover:text-white/70"
            }`}
          >
            {tab === "favorites" ? "My Favorites" : ""}
          </button>
        ))}
      </div>

      <div className="mt-3 w-full rounded-2xl border border-white/10 bg-[#1a1a1a] p-4">
        {mainTab === "favorites" ? (
          <>
            <div className="mb-4 flex w-fit gap-1 rounded-lg border border-white/10 bg-[#0f0f0f] p-1">
              {(["skateparks", "streetspots"] as FavTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFavTab(tab)}
                  className={`cursor-pointer rounded-md px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    favTab === tab
                      ? "border border-brand/25 bg-brand/15 text-brand"
                      : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {tab === "skateparks" ? "Parks" : "Street"}
                </button>
              ))}
            </div>

            {favTab === "skateparks" ? (
              <>
                <FavoritesGrid
                  items={parkItems}
                  isLoading={parkFavs.isLoading}
                  isError={parkFavs.isError}
                  hrefPrefix="/skateparks"
                  emptyText="No favorite parks yet"
                />
                <div className="mt-4">
                  <PaginationControls
                    currentPage={parkPage}
                    totalPages={parkTotalPages}
                    onPageChange={setParkPage}
                  />
                </div>
              </>
            ) : (
              <>
                <FavoritesGrid
                  items={streetItems}
                  isLoading={streetFavs.isLoading}
                  isError={streetFavs.isError}
                  hrefPrefix="/streetspots"
                  emptyText="No favorite street spots yet"
                />
                <div className="mt-4">
                  <PaginationControls
                    currentPage={streetPage}
                    totalPages={streetTotalPages}
                    onPageChange={setStreetPage}
                  />
                </div>
              </>
            )}
          </>
        ) : (
          <p className="flex h-48 items-center justify-center text-sm text-white/25">
            No videos yet
          </p>
        )}
      </div>

      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={deleteProfile}
        title="Delete Profile"
        message="Are you sure you want to delete your profile? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
      />
    </div>
  );
}
