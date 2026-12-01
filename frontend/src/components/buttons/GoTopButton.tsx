"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function GoTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#1a1a1a]/90 text-white shadow-lg backdrop-blur transition-all duration-300 hover:border-[#e8ff47]/40 hover:text-[#e8ff47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff47]/60 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </button>
  );
}
