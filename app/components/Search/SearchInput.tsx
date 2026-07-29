"use client";

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchInput = ({ value, onChange }: SearchInputProps) => {
  return (
    <input
      value={value}
      onChange={(ev) => onChange(ev.target.value)}
      placeholder="Search products, businesses, locations..."
      className="block w-full max-w-[600px] mx-auto rounded-md border border-black/10 bg-white px-4 py-3 text-ink shadow-sm outline-none transition-shadow placeholder:text-ink/40 focus:border-primary focus:ring-2 focus:ring-primary/20"
    />
  );
};
