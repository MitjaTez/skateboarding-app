"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";

export interface Coords {
  lat: number;
  lng: number;
}

const LJUBLJANA: [number, number] = [46.05, 14.51];
const ICON_URL = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const SHADOW_URL =
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

export default function StreetMap({
  onLocationSelect,
}: {
  onLocationSelect: (coords: Coords) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onLocationSelect);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    onSelectRef.current = onLocationSelect;
  });

  useEffect(() => {
    let map: LeafletMap | undefined;
    let cancelled = false;

    const init = async (center: [number, number]) => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current) return;

      const icon = L.icon({
        iconUrl: ICON_URL,
        shadowUrl: SHADOW_URL,
        iconSize: [25, 41],
        iconAnchor: [12, 41],
      });

      const instance = L.map(containerRef.current).setView(center, 13);
      map = instance;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(instance);

      let marker: Marker | undefined;
      instance.on("click", (event) => {
        const { lat, lng } = event.latlng;
        if (marker) {
          marker.setLatLng(event.latlng);
        } else {
          marker = L.marker(event.latlng, { icon }).addTo(instance);
        }
        onSelectRef.current({ lat, lng });
      });

      setReady(true);
    };

    const start = (center: [number, number]) => {
      if (!cancelled) void init(center);
    };

    if (!navigator.geolocation) {
      start(LJUBLJANA);
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => start([pos.coords.latitude, pos.coords.longitude]),
        () => start(LJUBLJANA),
        { timeout: 10000 },
      );
    }

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div className="relative h-[450px] w-full overflow-hidden rounded-xl bg-white/5">
      <div ref={containerRef} className="h-full w-full" />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center text-white/40">
          Loading map...
        </div>
      )}
    </div>
  );
}
