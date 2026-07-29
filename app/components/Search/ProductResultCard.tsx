import Image from "next/image";
import { Product } from "@/app/lib/search/types";
import { ListLayout } from "./ListLayoutToggle";

export interface ProductResultCardProps {
  product: Product;
  layout: ListLayout;
}

export const ProductResultCard = ({ product, layout }: ProductResultCardProps) => {
  const defaultVariant = product.variants?.find((v) => v.isDefault) ?? product.variants?.[0];
  const location = [product.business?.city, product.business?.state]
    .filter(Boolean)
    .join(", ");

  const image = (
    <div
      className={`relative shrink-0 overflow-hidden bg-primary/5 ${
        layout === "grid" ? "aspect-square w-full rounded-md" : "h-20 w-20 rounded-md"
      }`}
    >
      {product.imageUrl ? (
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={layout === "grid" ? 320 : 80}
          height={layout === "grid" ? 320 : 80}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="h-full w-full flex items-center justify-center text-primary/30 text-xs">
          No image
        </div>
      )}

      {layout === "grid" && product.business?.name && (
        <div className="absolute inset-x-0 bottom-0 bg-white/90 px-1.5 py-1">
          <span className="block truncate text-[10px] font-semibold text-primary">
            {product.business.name}
          </span>
        </div>
      )}
    </div>
  );

  const details = (
    <div className="flex flex-col gap-1 min-w-0">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-medium text-ink truncate">{product.name}</span>
        {defaultVariant && (
          <span className="text-sm font-medium text-primary whitespace-nowrap">
            {product.business?.currencyCode ?? ""} {defaultVariant.price.toLocaleString()}
          </span>
        )}
      </div>
      {product.tagline && (
        <p className="text-sm text-ink/60 line-clamp-2">{product.tagline}</p>
      )}
      <div className="flex flex-wrap gap-x-3 text-xs text-ink/40 mt-1">
        {layout === "line" && product.business?.name && <span>{product.business.name}</span>}
        {location && <span>{location}</span>}
        {product.category?.name && <span>{product.category.name}</span>}
      </div>
    </div>
  );

  if (layout === "grid") {
    return (
      <li className="flex flex-col rounded-lg border border-black/5 bg-white overflow-hidden shadow-sm transition-shadow hover:shadow-md">
        {image}
        <div className="p-3">{details}</div>
      </li>
    );
  }

  return (
    <li className="flex gap-4 rounded-lg border border-black/5 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      {image}
      {details}
    </li>
  );
};
