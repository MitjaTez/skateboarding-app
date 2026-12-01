import { Suspense } from "react";
import StreetDetailPage from "./street-detail";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] w-full items-center justify-center bg-[#0f0f0f]" />
      }
    >
      <StreetDetailPage />
    </Suspense>
  );
}
