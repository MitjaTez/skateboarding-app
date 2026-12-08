export const SURFACE_TYPES = [
  "concrete",
  "wood",
  "metal",
  "brick",
  "granite",
  "asphalt",
  "plastic",
  "other",
] as const;
export const CROWD_TYPES = [
  "empty",
  "chill",
  "moderate",
  "busy",
  "packed",
] as const;
export const LIGHT_TYPES = ["yes", "no"] as const;

export type SurfaceType = (typeof SURFACE_TYPES)[number];
export type CrowdType = (typeof CROWD_TYPES)[number];
export type LightType = (typeof LIGHT_TYPES)[number];

export interface SkateparkImage {
  id: number;
  url: string;
}

export interface Skatepark {
  id: number;
  name: string;
  surfaceType: SurfaceType;
  openingHours: string | null;
  lightType: LightType;
  crowdType: CrowdType;
  entryFee: number;
  description: string;
  latitude: number;
  longitude: number;
  images: SkateparkImage[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateSkateparkData {
  name: string;
  surfaceType: SurfaceType;
  lightType: LightType;
  crowdType: CrowdType;
  latitude: number;
  longitude: number;
  openingHours?: string;
  entryFee: number;
  description?: string;
  images: File[];
}

export interface SkateparkFavorite {
  id: number;
  userId: number;
  skateparkId: number;
  createdAt: string;
  skatepark: Skatepark;
}

export interface PaginationParams {
  limit?: number;
  offset?: number;
}

export interface SkateparkFavoritesResponse {
  data: SkateparkFavorite[];
  total: number;
  limit: number;
  offset: number;
  nextPage: number | null;
}

export const SURFACE_LABELS: Record<SurfaceType, string> = {
  concrete: "Concrete",
  wood: "Wood",
  metal: "Metal",
  brick: "Brick",
  granite: "Granite",
  asphalt: "Asphalt",
  plastic: "Plastic",
  other: "Other",
};

export const CROWD_LABELS: Record<CrowdType, string> = {
  empty: "Empty",
  chill: "Chill / Not busy",
  moderate: "Moderate crowd",
  busy: "Busy",
  packed: "Packed",
};

export const LIGHT_LABELS: Record<LightType, string> = {
  yes: "Yes",
  no: "No",
};
