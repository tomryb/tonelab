export type VerificationStatus = "verified" | "community" | "unverified";

export interface GearCategory {
  id: string;
  name: string;
  slug: string;
}

export interface GearDeviceSummary {
  id: string;
  brandName: string;
  name: string;
  category: GearCategory;
  effectType: string | null;
  verificationStatus: VerificationStatus;
  imageUrl: string | null;
}

export interface DashboardOverview {
  gearCount: number;
  pedalboardCount: number;
  recipeCount: number;
  recentGear: GearDeviceSummary[];
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
