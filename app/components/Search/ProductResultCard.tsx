import Image from "next/image";
import { Product } from "@/app/lib/search/types";

export interface ProductResultCardProps {
  product: Product;
}

export const ProductResultCard = ({ product }: ProductResultCardProps) => {
  const defaultVariant = product.variants?.find((v) => v.isDefault) ?? product.variants?.[0];
  const location = [product.business?.city, product.business?.state]
    .filter(Boolean)
    .join(", ");

  return (
    <li className="flex gap-4 rounded-lg border border-black/5 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-primary/5">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={80}
            height={80}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-primary/30 text-xs">
            No image
          </div>
        )}
      </div>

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
          {product.business?.name && <span>{product.business.name}</span>}
          {location && <span>{location}</span>}
          {product.category?.name && <span>{product.category.name}</span>}
        </div>
      </div>
    </li>
  );
};
