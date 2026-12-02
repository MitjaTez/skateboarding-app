"use client";

import { useRouter } from "next/navigation";
import HeroSection from "../features/home/HeroSection";
import { Calendar } from "../features/home/calendar/Calendar";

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
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection handleNavigate={handleNavigate} />
      <Calendar />
    </div>
  );
}
