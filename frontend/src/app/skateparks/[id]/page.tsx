import { Suspense } from "react";
import SkateparkDetailPage from "./skatepark-detail";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] w-full items-center justify-center bg-[#0f0f0f]" />
      }
    >
      <SkateparkDetailPage />
    </Suspense>
  );
}
