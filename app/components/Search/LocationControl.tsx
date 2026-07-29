"use client";
import { NIGERIAN_STATES } from "@/app/lib/search/nigerianStates";
import { GeolocationStatus } from "@/app/lib/search/useGeolocation";

export const CURRENT_LOCATION_VALUE = "current-location";

export interface LocationControlProps {
  value: string;
  geolocationStatus: GeolocationStatus;
  onChange: (value: string) => void;
}

export const LocationControl = ({ value, geolocationStatus, onChange }: LocationControlProps) => {
  const showDeniedHint = value === CURRENT_LOCATION_VALUE && geolocationStatus === "denied";
  const showUnsupportedHint =
    value === CURRENT_LOCATION_VALUE && geolocationStatus === "unsupported";

  return (
    <div className="flex flex-col items-end gap-1">
      <select
        value={value}
        onChange={(ev) => onChange(ev.target.value)}
        className="rounded-md border border-black/10 bg-white px-3 py-1.5 text-sm text-ink/80 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        aria-label="Search location"
      >
        <option value={CURRENT_LOCATION_VALUE}>
          {geolocationStatus === "locating" ? "Locating…" : "📍 Use Current Location"}
        </option>
        <optgroup label="Nigerian States">
          {NIGERIAN_STATES.map((state) => (
            <option key={state.slug} value={state.slug}>
              {state.name}
            </option>
          ))}
        </optgroup>
      </select>

      {showDeniedHint && (
        <span className="text-xs text-ink/40">Location denied — pick a state instead.</span>
      )}
      {showUnsupportedHint && (
        <span className="text-xs text-ink/40">Location isn&apos;t supported here.</span>
      )}
    </div>
  );
};
