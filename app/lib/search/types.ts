export enum ResourceType {
  PRODUCT = "PRODUCT",
  BUSINESS_PROFILE = "BUSINESS_PROFILE",
}

export interface GeoFilter {
  latitude: number;
  longitude: number;
  radiusKm: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductVariant {
  id: string;
  price: number;
  stock: number;
  isDefault: boolean;
}

export interface BusinessSummary {
  id: string;
  name: string;
  description?: string;
  city?: string;
  state?: string;
  countryCode?: string;
  currencyCode?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  type: string;
  unit: string;
  negotiable: boolean;
  business?: BusinessSummary;
  brand?: Brand;
  category?: Category;
  variants: ProductVariant[];
  imageUrl?: string;
}

export interface Business {
  id: string;
  name: string;
  description?: string;
  type: string;
  city?: string;
  state?: string;
  countryCode?: string;
  websiteUrl?: string;
  numFollowers: number;
  logoUrl?: string;
}

export interface SearchResult<T> {
  resourceType: ResourceType;
  total: number;
  limit: number;
  page: number;
  records: T[];
}

export type ProductSearchResult = SearchResult<Product>;
export type BusinessSearchResult = SearchResult<Business>;
