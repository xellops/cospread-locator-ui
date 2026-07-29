"use client";
import type { ComponentType } from "react";

export type ViewMode = "list" | "map";

export interface ViewModeToggleProps {
  value: ViewMode;
  onChange: (value: ViewMode) => void;
}

const ListIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <line x1="4" y1="5" x2="16" y2="5" />
    <line x1="4" y1="10" x2="16" y2="10" />
    <line x1="4" y1="15" x2="16" y2="15" />
  </svg>
);

const MapIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M10 18s6-5.686 6-10a6 6 0 1 0-12 0c0 4.314 6 10 6 10Z" />
    <circle cx="10" cy="8" r="2" />
  </svg>
);

const OPTIONS: { value: ViewMode; label: string; icon: ComponentType }[] = [
  { value: "list", label: "List", icon: ListIcon },
  { value: "map", label: "Map", icon: MapIcon },
];

export const ViewModeToggle = ({ value, onChange }: ViewModeToggleProps) => {
  return (
    <div className="flex gap-2" role="tablist" aria-label="Results view">
      {OPTIONS.map((option) => {
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={value === option.value}
            onClick={() => onChange(option.value)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm border font-medium transition-colors ${
              value === option.value
                ? "bg-primary/10 text-primary border-primary/30"
                : "bg-white text-ink/70 border-black/10 hover:border-primary/40"
            }`}
          >
            <Icon />
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
