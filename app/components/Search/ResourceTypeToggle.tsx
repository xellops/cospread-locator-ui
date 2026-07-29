"use client";
import { ResourceType } from "@/app/lib/search/types";

export interface ResourceTypeToggleProps {
  value: ResourceType;
  onChange: (value: ResourceType) => void;
}

const OPTIONS: { value: ResourceType; label: string }[] = [
  { value: ResourceType.PRODUCT, label: "Products" },
  { value: ResourceType.BUSINESS_PROFILE, label: "Businesses" },
];

export const ResourceTypeToggle = ({ value, onChange }: ResourceTypeToggleProps) => {
  return (
    <div
      className="flex w-full gap-6 border-b border-black/10"
      role="tablist"
      aria-label="Search resource type"
    >
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          onClick={() => onChange(option.value)}
          className={`-mb-px border-b-2 pb-2 text-sm font-medium transition-colors ${
            value === option.value
              ? "border-primary text-primary"
              : "border-transparent text-ink/50 hover:text-ink/80"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
