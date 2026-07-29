import Image from "next/image";
import { Business } from "@/app/lib/search/types";

export interface BusinessResultCardProps {
  business: Business;
}

export const BusinessResultCard = ({ business }: BusinessResultCardProps) => {
  const location = [business.city, business.state, business.countryCode]
    .filter(Boolean)
    .join(", ");

  return (
    <li className="flex gap-4 rounded-lg border border-black/5 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-primary/5">
        {business.logoUrl ? (
          <Image
            src={business.logoUrl}
            alt={business.name}
            width={56}
            height={56}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-primary font-semibold">
            {business.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1 min-w-0">
        <span className="font-medium text-ink truncate">{business.name}</span>
        {business.description && (
          <p className="text-sm text-ink/60 line-clamp-2">{business.description}</p>
        )}
        <div className="flex flex-wrap gap-x-3 text-xs text-ink/40 mt-1">
          {location && <span>{location}</span>}
          <span>{business.numFollowers?.toLocaleString() || "0"} followers</span>
        </div>
      </div>
    </li>
  );
};
