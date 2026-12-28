interface RecipeStep {
  effectType: string;
  alternatives?: readonly string[];
}

interface OwnedGear {
  id: string;
  nickname: string | null;
  device: {
    name: string;
    effectType: string | null;
    brand: {
      name: string;
    };
  };
}

export function matchRecipeSteps<T extends RecipeStep>(
  steps: readonly T[],
  ownedGear: readonly OwnedGear[],
) {
  return steps.map((step) => {
    const candidates = [step.effectType, ...(step.alternatives ?? [])];
    const match = ownedGear.find(
      (item) =>
        item.device.effectType &&
        candidates.some(
          (candidate) => candidate.toLowerCase() === item.device.effectType?.toLowerCase(),
        ),
    );

    return {
      ...step,
      available: Boolean(match),
      matchingGear: match
        ? {
            id: match.id,
            name: `${match.device.brand.name} ${match.nickname || match.device.name}`,
          }
        : null,
      matchedEffectType: match?.device.effectType ?? null,
    };
  });
}
