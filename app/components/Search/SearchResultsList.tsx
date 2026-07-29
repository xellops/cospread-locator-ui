import { Business, Product, ResourceType } from "@/app/lib/search/types";
import { ProductResultCard } from "./ProductResultCard";
import { BusinessResultCard } from "./BusinessResultCard";

export interface SearchResultsListProps {
  resourceType: ResourceType;
  records: (Product | Business)[];
  isLoading: boolean;
  error: string | null;
}

export const SearchResultsList = ({
  resourceType,
  records,
  isLoading,
  error,
}: SearchResultsListProps) => {
  if (error) {
    return <p className="text-sm text-red-600 mt-4 text-center">{error}</p>;
  }

  if (isLoading && records.length === 0) {
    return <p className="text-sm text-ink/40 mt-4 text-center">Searching…</p>;
  }

  if (!isLoading && records.length === 0) {
    return <p className="text-sm text-ink/40 mt-4 text-center">No results found.</p>;
  }

  return (
    <ul className="flex flex-col gap-3 mt-4">
      {records.map((record) =>
        resourceType === ResourceType.PRODUCT ? (
          <ProductResultCard key={record.id} product={record as Product} />
        ) : (
          <BusinessResultCard key={record.id} business={record as Business} />
        ),
      )}
    </ul>
  );
};
