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
    <div className="flex gap-2" role="tablist" aria-label="Search resource type">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          onClick={() => onChange(option.value)}
          className={`px-3 py-1 rounded-full text-sm border font-medium transition-colors ${
            value === option.value
              ? "bg-primary text-white border-primary"
              : "bg-white text-ink/70 border-black/10 hover:border-primary/40"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
