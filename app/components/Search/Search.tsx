"use client";
import { useEffect, useState } from "react";
import { Business, Product, ResourceType } from "@/app/lib/search/types";
import { useDebouncedValue } from "@/app/lib/search/useDebouncedValue";
import { Coordinates } from "@/app/lib/search/useGeolocation";
import { ResourceTypeToggle } from "./ResourceTypeToggle";
import { SearchResultsList } from "./SearchResultsList";
import { SearchMap } from "./SearchMap";
import { ViewMode, ViewModeToggle } from "./ViewModeToggle";
import { ListLayout, ListLayoutToggle } from "./ListLayoutToggle";

export interface SearchProps {
  location: Coordinates | null;
  radiusKm: number;
  searchText: string;
}

export const Search = ({ location, radiusKm, searchText }: SearchProps) => {
  const [resourceType, setResourceType] = useState<ResourceType>(ResourceType.PRODUCT);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [listLayout, setListLayout] = useState<ListLayout>("line");
  const [records, setRecords] = useState<(Product | Business)[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedText = useDebouncedValue(searchText, 350);
  const hasQuery = !!debouncedText || !!location;

  useEffect(() => {
    if (!hasQuery) return;

    const controller = new AbortController();

    async function runSearch() {
      setIsLoading(true);
      setError(null);

      const params = new URLSearchParams({ resourceType });
      if (debouncedText) params.set("text", debouncedText);
      if (location) {
        params.set("latitude", String(location.latitude));
        params.set("longitude", String(location.longitude));
        params.set("radiusKm", String(radiusKm));
      }

      try {
        const res = await fetch(`/api/search?${params.toString()}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Search failed");
        setRecords(data.records);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    runSearch();

    return () => controller.abort();
  }, [hasQuery, debouncedText, resourceType, location, radiusKm]);

  const visibleRecords = hasQuery ? records : [];
  const visibleError = hasQuery ? error : null;

  return (
    <div className="flex flex-col gap-4">
      <ResourceTypeToggle value={resourceType} onChange={setResourceType} />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <ViewModeToggle value={viewMode} onChange={setViewMode} />
          {viewMode === "list" && (
            <ListLayoutToggle value={listLayout} onChange={setListLayout} />
          )}
        </div>

        {viewMode === "map" ? (
          <SearchMap center={location} radiusKm={radiusKm} />
        ) : (
          <SearchResultsList
            resourceType={resourceType}
            records={visibleRecords}
            isLoading={isLoading}
            error={visibleError}
            layout={listLayout}
          />
        )}
      </div>
    </div>
  );
};
