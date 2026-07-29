"use client";
import dynamic from "next/dynamic";
import { Coordinates } from "@/app/lib/search/useGeolocation";

const SearchMapInner = dynamic(
  () => import("./SearchMapInner").then((mod) => mod.SearchMapInner),
  { ssr: false, loading: () => <MapPlaceholder text="Loading map…" /> },
);

const MapPlaceholder = ({ text }: { text: string }) => (
  <div className="h-full w-full flex items-center justify-center text-sm text-ink/40 bg-primary/5">
    {text}
  </div>
);

export interface SearchMapProps {
  center: Coordinates | null;
  radiusKm: number;
}

export const SearchMap = ({ center, radiusKm }: SearchMapProps) => {
  return (
    <div className="h-[70vh] min-h-[420px] w-full rounded-lg overflow-hidden border border-black/5 shadow-sm">
      {center ? (
        <SearchMapInner center={center} radiusKm={radiusKm} />
      ) : (
        <MapPlaceholder text="Choose a location to see the map" />
      )}
    </div>
  );
};
