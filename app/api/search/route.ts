import { NextRequest, NextResponse } from "next/server";
import { Business, Product, ResourceType } from "@/app/lib/search/types";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;

interface UpstreamProduct extends Product {
  defaultAttachmentReference?: string;
  attachments?: { reference: string; file?: { key?: string } }[];
}

interface UpstreamBusiness extends Business {
  logoPath?: string;
}

function buildFileUrl(key?: string | null): string | undefined {
  const fileBaseUrl = process.env.NEXT_PUBLIC_COSPREAD_FILE_BASE_URL;
  if (!key || !fileBaseUrl) return undefined;
  return `${fileBaseUrl.replace(/\/$/, "")}/${key.replace(/^\//, "")}`;
}

function withProductImage(product: UpstreamProduct): Product {
  const attachments = product.attachments ?? [];
  const attachment =
    attachments.find(
      (a) => a.reference === product.defaultAttachmentReference,
    ) ?? attachments[0];

  return { ...product, imageUrl: buildFileUrl(attachment?.file?.key) };
}

function withBusinessLogo(business: UpstreamBusiness): Business {
  return { ...business, logoUrl: buildFileUrl(business.logoPath) };
}

export async function GET(request: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_COSPREAD_MARKET_API_BASE_URL;

  if (!baseUrl) {
    return NextResponse.json(
      {
        message:
          "Search is not configured (missing NEXT_PUBLIC_COSPREAD_MARKET_API_BASE_URL)",
      },
      { status: 500 },
    );
  }

  const params = request.nextUrl.searchParams;
  const text = params.get("text")?.trim() || undefined;
  const resourceType =
    params.get("resourceType") === ResourceType.BUSINESS_PROFILE
      ? ResourceType.BUSINESS_PROFILE
      : ResourceType.PRODUCT;
  const page = params.get("page") || String(DEFAULT_PAGE);
  const limit = params.get("limit") || String(DEFAULT_LIMIT);

  const latitude = params.get("latitude");
  const longitude = params.get("longitude");
  const radiusKm = params.get("radiusKm");

  const geo =
    latitude != null && longitude != null
      ? {
          latitude: Number(latitude),
          longitude: Number(longitude),
          radiusKm: radiusKm != null ? Number(radiusKm) : undefined,
        }
      : {};

  const isBusinessSearch = resourceType === ResourceType.BUSINESS_PROFILE;
  const upstreamPath = isBusinessSearch
    ? "/v1/search/businesses"
    : "/v1/search";
  const upstreamUrl = `${baseUrl}${upstreamPath}?page=${page}&limit=${limit}`;

  const body = isBusinessSearch
    ? { text, ...geo }
    : { text, resourceType: ResourceType.PRODUCT, ...geo };

  let upstreamResponse: Response;

  try {
    upstreamResponse = await fetch(upstreamUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to reach the search service" },
      { status: 502 },
    );
  }

  if (!upstreamResponse.ok) {
    const errorBody = await upstreamResponse.json().catch(() => null);

    return NextResponse.json(
      { message: errorBody?.message || "Search request failed" },
      { status: upstreamResponse.status },
    );
  }

  const { data } = await upstreamResponse.json();

  // `/v1/search/businesses` returns a PaginatedResult directly; the generic
  // `/v1/search` endpoint wraps it as `{ [resourceType]: PaginatedResult }`.
  const paginatedResult = isBusinessSearch ? data : data[resourceType];

  const records = isBusinessSearch
    ? paginatedResult.records.map(withBusinessLogo)
    : paginatedResult.records.map(withProductImage);

  return NextResponse.json({
    resourceType,
    total: paginatedResult.total,
    limit: paginatedResult.limit,
    page: paginatedResult.page,
    records,
  });
}
