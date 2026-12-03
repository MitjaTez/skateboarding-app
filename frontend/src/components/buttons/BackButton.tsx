"use client";

import { FaArrowLeft } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";

const EXCLUDED_ROUTES = ["/", "/login", "/reset", "/register"];

export const BackButton = () => {
  const router = useRouter();
  const pathname = usePathname();

  if (!pathname || EXCLUDED_ROUTES.includes(pathname)) {
    return null;
  }

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  return (
    <button
      type="button"
      className="fixed left-4 top-24 z-[40] cursor-pointer rounded-full border-2 border-main-title-color p-2 text-[1rem] text-main-title-color backdrop-blur transition-opacity duration-200 hover:border-accent hover:text-accent hover:opacity-60 md:p-3 md:text-[1.4rem]"
      onClick={goBack}
      aria-label="Navigate back button"
    >
      <FaArrowLeft />
    </button>
  );
};
