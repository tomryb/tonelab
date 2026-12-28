import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface GearCategory {
  id: string;
  name: string;
  slug: string;
}

export interface GearDevice {
  id: string;
  name: string;
  slug: string;
  effectType: string | null;
  description: string | null;
  imageUrl: string | null;
  verificationStatus: "VERIFIED" | "COMMUNITY" | "UNVERIFIED";
  brand: {
    id: string;
    name: string;
  };
  category: GearCategory;
  powerRequirement: {
    voltage: string | null;
    currentMilliAmps: number | null;
    currentType: "AC" | "DC" | null;
    polarity: "CENTER_NEGATIVE" | "CENTER_POSITIVE" | null;
    connector: string | null;
  } | null;
  controls?: PedalboardControl[];
}

export interface GearListResponse {
  data: GearDevice[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    categories: GearCategory[];
  };
}

export interface UserGearItem {
  id: string;
  nickname: string | null;
  purchaseDate: string | null;
  purchasePrice: string | null;
  currency: string | null;
  condition: string | null;
  ownership: "OWNED" | "SOLD" | "LOANED";
  device: GearDevice;
  notes: Array<{ id: string; content: string }>;
  photos: Array<{ id: string; url: string; altText: string | null }>;
  createdAt: string;
}

export interface AddUserGearInput {
  deviceId: string;
  nickname?: string;
  condition?: string;
  purchaseDate?: string;
  purchasePrice?: number;
  currency?: string;
  note?: string;
}

export interface PedalboardControl {
  id: string;
  name: string;
  description: string | null;
}

export interface PedalboardSetting {
  id: string;
  controlName: string;
  value: string;
}

export interface PedalboardItem {
  id: string;
  sortOrder: number;
  userGear: UserGearItem;
  settings: PedalboardSetting[];
}

export interface Pedalboard {
  id: string;
  name: string;
  description: string | null;
  isPublic: boolean;
  updatedAt: string;
  items: Array<
    PedalboardItem & {
      userGear: UserGearItem & {
        device: GearDevice & { controls: PedalboardControl[] };
      };
    }
  >;
}

export interface PowerSupplyOutput {
  id: string;
  number: number;
  maxMilliAmps: number;
  voltage: string;
  currentType: "AC" | "DC";
  polarity: "CENTER_NEGATIVE" | "CENTER_POSITIVE" | null;
  isolated: boolean;
  connector: string | null;
  assignments: Array<{
    id: string;
    userGear: UserGearItem & {
      device: GearDevice;
    };
  }>;
}

export interface PowerSupply {
  id: string;
  brand: string;
  model: string;
  notes: string | null;
  outputs: PowerSupplyOutput[];
}

export interface AddPowerSupplyInput {
  brand: string;
  model: string;
  notes?: string;
  outputs: Array<{
    number: number;
    maxMilliAmps: number;
    voltage: number;
    currentType: "AC" | "DC";
    polarity?: "CENTER_NEGATIVE" | "CENTER_POSITIVE";
    isolated: boolean;
    connector?: string;
  }>;
}

export interface ToneRecipeStep {
  id: string;
  sortOrder: number;
  effectType: string;
  controlHints: Record<string, string> | null;
  explanation: string | null;
  alternatives: string[];
  available: boolean;
  matchingGear: { id: string; name: string } | null;
  matchedEffectType: string | null;
}

export interface ToneRecipe {
  id: string;
  userId: string | null;
  name: string;
  goal: string;
  genre: string | null;
  character: string | null;
  description: string | null;
  isPublic: boolean;
  steps: ToneRecipeStep[];
  matchPercent: number;
  availableCount: number;
}

export interface AddToneRecipeInput {
  name: string;
  goal: string;
  genre?: string;
  character?: string;
  description?: string;
  steps: Array<{
    effectType: string;
    explanation?: string;
    alternatives: string[];
  }>;
}

export interface Preset {
  id: string;
  userId: string | null;
  name: string;
  description: string | null;
  character: string | null;
  genre: string | null;
  authorName: string | null;
  isPublic: boolean;
  availableDeviceCount: number;
  isAvailable: boolean;
  devices: Array<{
    id: string;
    gearDevice: GearDevice & { controls: PedalboardControl[] };
    controlValues: Array<{ id: string; controlName: string; value: string }>;
  }>;
}

export interface AddPresetInput {
  name: string;
  description?: string;
  character?: string;
  genre?: string;
  devices: Array<{
    userGearId: string;
    values: Array<{ controlName: string; value: string }>;
  }>;
}

export interface CommunityItem {
  id: string;
  name: string;
  description: string | null;
  user: {
    displayName: string;
    bio: string | null;
    location: string | null;
  } | null;
  stats: {
    averageRating: number | null;
    ratingCount: number;
    commentCount: number;
    favoriteCount: number;
  };
}

export interface CommunityDiscovery {
  recipes: Array<CommunityItem & { goal: string; genre: string | null; character: string | null }>;
  presets: Array<CommunityItem & { character: string | null; genre: string | null }>;
  pedalboards: Array<CommunityItem>;
}

export interface CommunityProfile {
  id: string;
  displayName: string;
  bio: string | null;
  location: string | null;
  website: string | null;
  isPublic: boolean;
}

export interface ToneRecommendation {
  recipe: ToneRecipe;
  score: number;
  matchPercent: number;
  missingGear: string[];
  reasons: string[];
}

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
  displayName?: string;
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api",
  credentials: "include",
});

const offlineAwareBaseQuery: typeof rawBaseQuery = async (args, api, extra) => {
  const result = await rawBaseQuery(args, api, extra);
  if (
    "error" in result &&
    result.error &&
    typeof args === "object" &&
    args !== null &&
    "method" in args &&
    typeof args.method === "string" &&
    ["POST", "PUT", "PATCH", "DELETE"].includes(args.method)
  ) {
    if (typeof window !== "undefined" && !navigator.onLine) {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
      const { queueOfflineMutation } = await import("@/lib/offline-mutations");
      await queueOfflineMutation({
        url: new URL(String(args.url), `${baseUrl}/`).toString(),
        method: args.method as "POST" | "PUT" | "PATCH" | "DELETE",
        body: "body" in args ? args.body : undefined,
      });
    }
  }
  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: offlineAwareBaseQuery,
  tagTypes: ["Gear", "UserGear", "Pedalboards", "Power", "ToneRecipes", "Presets", "Community"],
  endpoints: (builder) => ({
    getSession: builder.query<{ data: AuthUser }, void>({
      query: () => "/auth/session",
    }),
    signup: builder.mutation<{ data: AuthUser }, AuthCredentials>({
      query: (body) => ({ url: "/auth/signup", method: "POST", body }),
    }),
    login: builder.mutation<{ data: AuthUser }, AuthCredentials>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
    }),
    logout: builder.mutation<void, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
    }),
    getGear: builder.query<GearListResponse, { search?: string; category?: string }>({
      query: (params) => ({
        url: "/gear",
        params,
      }),
      providesTags: ["Gear"],
    }),
    getUserGear: builder.query<{ data: UserGearItem[]; meta: { total: number } }, void>({
      query: () => "/user-gear",
      providesTags: ["UserGear"],
    }),
    addUserGear: builder.mutation<{ data: UserGearItem }, AddUserGearInput>({
      query: (body) => ({
        url: "/user-gear",
        method: "POST",
        body,
      }),
      invalidatesTags: ["UserGear"],
    }),
    deleteUserGear: builder.mutation<void, string>({
      query: (id) => ({
        url: `/user-gear/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["UserGear"],
    }),
    getPedalboards: builder.query<{ data: Pedalboard[]; meta: { total: number } }, void>({
      query: () => "/pedalboards",
      providesTags: ["Pedalboards"],
    }),
    createPedalboard: builder.mutation<
      { data: Pedalboard },
      { name: string; description?: string }
    >({
      query: (body) => ({
        url: "/pedalboards",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Pedalboards"],
    }),
    addPedalboardItem: builder.mutation<void, { boardId: string; userGearId: string }>({
      query: ({ boardId, userGearId }) => ({
        url: `/pedalboards/${boardId}/items`,
        method: "POST",
        body: { userGearId },
      }),
      invalidatesTags: ["Pedalboards"],
    }),
    reorderPedalboard: builder.mutation<void, { boardId: string; itemIds: string[] }>({
      query: ({ boardId, itemIds }) => ({
        url: `/pedalboards/${boardId}/order`,
        method: "PUT",
        body: { itemIds },
      }),
      invalidatesTags: ["Pedalboards"],
    }),
    updatePedalboardSetting: builder.mutation<
      void,
      { boardId: string; itemId: string; controlName: string; value: string }
    >({
      query: ({ boardId, itemId, ...body }) => ({
        url: `/pedalboards/${boardId}/items/${itemId}/settings`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Pedalboards"],
    }),
    getPowerSupplies: builder.query<{ data: PowerSupply[]; meta: { total: number } }, void>({
      query: () => "/power/supplies",
      providesTags: ["Power"],
    }),
    createPowerSupply: builder.mutation<{ data: PowerSupply }, AddPowerSupplyInput>({
      query: (body) => ({
        url: "/power/supplies",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Power"],
    }),
    createPowerAssignment: builder.mutation<
      void,
      { supplyId: string; outputId: string; userGearId: string }
    >({
      query: (body) => ({
        url: "/power/assignments",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Power"],
    }),
    deletePowerAssignment: builder.mutation<void, string>({
      query: (id) => ({
        url: `/power/assignments/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Power"],
    }),
    getToneRecipes: builder.query<
      {
        data: ToneRecipe[];
        meta: { total: number; characters: string[]; ownedGearCount: number };
      },
      { character?: string; ownedOnly?: boolean }
    >({
      query: ({ character, ownedOnly }) => ({
        url: "/tone-recipes",
        params: {
          ...(character ? { character } : {}),
          ...(ownedOnly ? { ownedOnly: "true" } : {}),
        },
      }),
      providesTags: ["ToneRecipes"],
    }),
    createToneRecipe: builder.mutation<{ data: unknown }, AddToneRecipeInput>({
      query: (body) => ({
        url: "/tone-recipes",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ToneRecipes"],
    }),
    getPresets: builder.query<
      { data: Preset[]; meta: { total: number; ownedDeviceCount: number } },
      void
    >({
      query: () => "/presets",
      providesTags: ["Presets"],
    }),
    createPreset: builder.mutation<{ data: Preset }, AddPresetInput>({
      query: (body) => ({
        url: "/presets",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Presets"],
    }),
    recommendTone: builder.mutation<
      {
        data: {
          intent: { traits: string[]; language: string };
          recommendations: ToneRecommendation[];
          ownedGearCount: number;
          disclaimer: string;
        };
      },
      { prompt: string }
    >({
      query: (body) => ({
        url: "/tone-assistant/recommend",
        method: "POST",
        body,
      }),
    }),
    sendToneFeedback: builder.mutation<
      { data: unknown },
      { prompt: string; recipeId: string; rating: number; useful: boolean }
    >({
      query: (body) => ({
        url: "/tone-assistant/feedback",
        method: "POST",
        body,
      }),
    }),
    getCommunityDiscovery: builder.query<{ data: CommunityDiscovery }, void>({
      query: () => "/community/discover",
      providesTags: ["Community"],
    }),
    rateCommunityItem: builder.mutation<
      void,
      { targetType: "TONE_RECIPE" | "PRESET" | "PEDALBOARD"; targetId: string; value: number }
    >({
      query: (body) => ({ url: "/community/ratings", method: "PUT", body }),
      invalidatesTags: ["Community"],
    }),
    favoriteCommunityItem: builder.mutation<
      void,
      { targetType: "TONE_RECIPE" | "PRESET" | "PEDALBOARD"; targetId: string }
    >({
      query: (body) => ({ url: "/community/favorites", method: "PUT", body }),
      invalidatesTags: ["Community"],
    }),
    addCommunityComment: builder.mutation<
      void,
      {
        targetType: "TONE_RECIPE" | "PRESET" | "PEDALBOARD";
        targetId: string;
        content: string;
      }
    >({
      query: (body) => ({ url: "/community/comments", method: "POST", body }),
      invalidatesTags: ["Community"],
    }),
    getCommunityProfile: builder.query<{ data: CommunityProfile }, void>({
      query: () => "/community/profile",
      providesTags: ["Community"],
    }),
    updateCommunityProfile: builder.mutation<
      { data: CommunityProfile },
      {
        displayName: string;
        bio?: string;
        location?: string;
        website?: string;
        isPublic: boolean;
      }
    >({
      query: (body) => ({ url: "/community/profile", method: "PUT", body }),
      invalidatesTags: ["Community"],
    }),
    publishCommunityContent: builder.mutation<
      void,
      {
        targetType: "TONE_RECIPE" | "PRESET" | "PEDALBOARD";
        targetId: string;
        isPublic: boolean;
      }
    >({
      query: ({ targetType, targetId, isPublic }) => ({
        url: `/community/publish/${targetType}/${targetId}`,
        method: "PUT",
        body: { isPublic },
      }),
      invalidatesTags: ["Community", "ToneRecipes", "Presets", "Pedalboards"],
    }),
  }),
});

export const {
  useGetSessionQuery,
  useSignupMutation,
  useLoginMutation,
  useLogoutMutation,
  useGetGearQuery,
  useGetUserGearQuery,
  useAddUserGearMutation,
  useDeleteUserGearMutation,
  useGetPedalboardsQuery,
  useCreatePedalboardMutation,
  useAddPedalboardItemMutation,
  useReorderPedalboardMutation,
  useUpdatePedalboardSettingMutation,
  useGetPowerSuppliesQuery,
  useCreatePowerSupplyMutation,
  useCreatePowerAssignmentMutation,
  useDeletePowerAssignmentMutation,
  useGetToneRecipesQuery,
  useCreateToneRecipeMutation,
  useGetPresetsQuery,
  useCreatePresetMutation,
  useRecommendToneMutation,
  useSendToneFeedbackMutation,
  useGetCommunityDiscoveryQuery,
  useRateCommunityItemMutation,
  useFavoriteCommunityItemMutation,
  useAddCommunityCommentMutation,
  useGetCommunityProfileQuery,
  useUpdateCommunityProfileMutation,
  usePublishCommunityContentMutation,
} = api;
