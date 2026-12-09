"use client";

import { useRouter } from "next/navigation";
import HeroSection from "../features/home/HeroSection";
import NewsSection from "../features/home/NewsSection";
import LatestSpots from "../features/home/LatestSpots";

const ROUTES: Record<string, string> = {
  skateparks: "/skateparks",
  streetspots: "/streetspots",
  form: "/form",
  news: "/news",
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
        <div className="w-full max-w-[1200px]">
          <NewsSection />
        </div>
      </section>
      <section className="w-full bg-[#141414] px-4 py-16">
        <div className="mx-auto grid w-full max-w-7xl  items-center gap-4 ">
          <LatestSpots />
        </div>
      </section>
    </div>
  );
}
