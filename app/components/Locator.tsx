"use client";
import { useState } from "react";
import { Container } from "./Container";
import { HeroMapIllustration } from "./HeroMapIllustration";
import { Logo } from "./Logo";
import { Search } from "./Search/Search";
import { SearchInput } from "./Search/SearchInput";
import { CURRENT_LOCATION_VALUE, LocationControl } from "./Search/LocationControl";
import { Coordinates, useGeolocation } from "@/app/lib/search/useGeolocation";
import { NIGERIAN_STATES } from "@/app/lib/search/nigerianStates";

const CURRENT_LOCATION_RADIUS_KM = 25;
const STATE_RADIUS_KM = 80;
const DEFAULT_STATE_SLUG = "lagos";

export const Locator = () => {
  const geolocation = useGeolocation();
  const { request: requestLocation } = geolocation;
  const [locationValue, setLocationValue] = useState<string>(DEFAULT_STATE_SLUG);
  const [searchText, setSearchText] = useState("");

  const handleLocationChange = (value: string) => {
    setLocationValue(value);
    if (value === CURRENT_LOCATION_VALUE) {
      requestLocation();
    }
  };

  const selectedState = NIGERIAN_STATES.find((state) => state.slug === locationValue);
  const isCurrentLocation = locationValue === CURRENT_LOCATION_VALUE;
  const location: Coordinates | null = isCurrentLocation
    ? geolocation.coords
    : (selectedState?.coords ?? null);
  const radiusKm = isCurrentLocation ? CURRENT_LOCATION_RADIUS_KM : STATE_RADIUS_KM;

  return (
    <div className="font-sans min-h-screen">
      <header className="border-b border-black/5">
        <Container>
          <div className="py-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Logo className="h-5 w-auto text-primary" />
              <span className="text-sm text-ink/50">Locator</span>
            </div>
            <LocationControl
              value={locationValue}
              geolocationStatus={geolocation.status}
              onChange={handleLocationChange}
            />
          </div>
        </Container>
      </header>

      <main className="bg-white">
        <div className="relative overflow-hidden bg-primary">
          <HeroMapIllustration />
          <div className="absolute inset-0 bg-primary/55" />

          <Container>
            <div className="relative z-10 py-10 md:py-14 text-center max-w-2xl mx-auto">
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
                Find businesses and products near you
              </h1>
              <p className="mt-2 text-sm text-white/70">
                Search CoSpread&apos;s marketplace by name, category, or location.
              </p>
            </div>

            <div className="relative z-10 pb-10 md:pb-14">
              <SearchInput value={searchText} onChange={setSearchText} />
            </div>
          </Container>
        </div>

        <Container>
          <div className="pt-8 pb-16">
            <Search location={location} radiusKm={radiusKm} searchText={searchText} />
          </div>
        </Container>
      </main>
    </div>
  );
};
