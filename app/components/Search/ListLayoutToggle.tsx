"use client";
import type { ComponentType } from "react";

export type ListLayout = "line" | "grid";

export interface ListLayoutToggleProps {
  value: ListLayout;
  onChange: (value: ListLayout) => void;
}

const LineIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <rect x="3" y="8" width="14" height="4" rx="2" />
  </svg>
);

const GridIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <rect x="2" y="2" width="7" height="7" rx="1.5" />
    <rect x="11" y="2" width="7" height="7" rx="1.5" />
    <rect x="2" y="11" width="7" height="7" rx="1.5" />
    <rect x="11" y="11" width="7" height="7" rx="1.5" />
  </svg>
);

const OPTIONS: { value: ListLayout; label: string; icon: ComponentType }[] = [
  { value: "line", label: "Line", icon: LineIcon },
  { value: "grid", label: "Grid", icon: GridIcon },
];

export const ListLayoutToggle = ({ value, onChange }: ListLayoutToggleProps) => {
  return (
    <div className="flex gap-2" role="tablist" aria-label="Results layout">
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
