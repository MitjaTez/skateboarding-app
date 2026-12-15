"use client";

import { useRouter } from "next/navigation";
import HeroSection from "../features/home/HeroSection";
import NewsSection from "../features/home/NewsSection";
import CommunityHighlights from "../features/home/CommunityHighlights";
import IconicSkateparts from "../features/home/iconic-skateparts/IconicSkateparts";
import LatestSpots from "../features/home/LatestSpots";

const ROUTES: Record<string, string> = {
  skateparks: "/skateparks",
  streetspots: "/streetspots",
  form: "/form",
  news: "/news",
  support: "/support",
};

export default function Home() {
  const router = useRouter();

  const handleNavigate = (item: string) => {
    router.push(ROUTES[item] ?? "/");
  };

  return (
    <div className="flex flex-1 flex-col items-center">
      <section className="w-full">
        <HeroSection handleNavigate={handleNavigate} />
      </section>

      <section className="flex w-full justify-center bg-[#0f0f0f] px-4 py-16">
        <div className="flex w-full max-w-[1400px] flex-col lg:flex-row">
          <div className="min-w-0 flex-1">
            <NewsSection />
          </div>

          <div className="w-full border-t border-gray-700 mt-10 sm:hidden" />

          <CommunityHighlights />
        </div>
      </section>
      <section className="flex w-full justify-center bg-[#0f0f0f] px-4 py-16">
        <IconicSkateparts />
      </section>
    </div>
  );
}
