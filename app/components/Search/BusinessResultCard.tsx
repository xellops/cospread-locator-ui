import Image from "next/image";
import { Business } from "@/app/lib/search/types";
import { ListLayout } from "./ListLayoutToggle";

export interface BusinessResultCardProps {
  business: Business;
  layout: ListLayout;
}

export const BusinessResultCard = ({ business, layout }: BusinessResultCardProps) => {
  const location = [business.city, business.state, business.countryCode]
    .filter(Boolean)
    .join(", ");
  const isGrid = layout === "grid";

  const logo = (
    <div
      className={`shrink-0 overflow-hidden rounded-full bg-primary/5 ${
        isGrid ? "h-16 w-16 mx-auto" : "h-14 w-14"
      }`}
    >
      {business.logoUrl ? (
        <Image
          src={business.logoUrl}
          alt={business.name}
          width={isGrid ? 64 : 56}
          height={isGrid ? 64 : 56}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="h-full w-full flex items-center justify-center text-primary font-semibold">
          {business.name.charAt(0).toUpperCase()}
        </div>
      )}
    </div>
  );

  const details = (
    <div className={`flex flex-col gap-1 min-w-0 ${isGrid ? "items-center text-center" : ""}`}>
      <span className="font-medium text-ink truncate">{business.name}</span>
      {business.description && (
        <p className="text-sm text-ink/60 line-clamp-2">{business.description}</p>
      )}
      <div
        className={`flex flex-wrap gap-x-3 text-xs text-ink/40 mt-1 ${isGrid ? "justify-center" : ""}`}
      >
        {location && <span>{location}</span>}
        <span>{business.numFollowers?.toLocaleString() || "0"} followers</span>
      </div>
    </div>
  );

  if (isGrid) {
    return (
      <li className="flex flex-col gap-3 rounded-lg border border-black/5 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
        {logo}
        {details}
      </li>
    );
  }

  return (
    <li className="flex gap-4 rounded-lg border border-black/5 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      {logo}
      {details}
    </li>
  );
};
