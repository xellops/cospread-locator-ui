"use client";
import { useEffect, useState } from "react";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { Search } from "./Search/Search";
import { CURRENT_LOCATION_VALUE, LocationControl } from "./Search/LocationControl";
import { Coordinates, useGeolocation } from "@/app/lib/search/useGeolocation";
import { NIGERIAN_STATES } from "@/app/lib/search/nigerianStates";

const CURRENT_LOCATION_RADIUS_KM = 25;
const STATE_RADIUS_KM = 80;

export const Locator = () => {
  const geolocation = useGeolocation();
  const { request: requestLocation } = geolocation;
  const [locationValue, setLocationValue] = useState<string>(CURRENT_LOCATION_VALUE);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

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
              onChange={setLocationValue}
            />
          </div>
        </Container>
      </header>

      <main className="bg-gradient-to-b from-primary/5 to-transparent">
        <Container>
          <div className="py-10 md:py-14 text-center max-w-2xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">
              Find businesses and products near you
            </h1>
            <p className="mt-2 text-sm text-ink/60">
              Search CoSpread&apos;s marketplace by name, category, or location.
            </p>
          </div>

          <div className="pb-16">
            <Search location={location} radiusKm={radiusKm} />
          </div>
        </Container>
      </main>
    </div>
  );
};
