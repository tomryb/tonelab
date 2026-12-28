interface RecipeLike {
  id: string;
  name: string;
  goal: string;
  genre: string | null;
  character: string | null;
  description: string | null;
  steps: Array<{
    effectType: string;
    explanation: string | null;
    alternatives: string[];
  }>;
}

interface OwnedGearLike {
  id: string;
  device: {
    name: string;
    effectType: string | null;
    brand: { name: string };
  };
}

interface FeedbackLike {
  recipeId: string | null;
  rating: number;
  useful: boolean;
}

const keywordGroups = {
  fuzzy: ["fuzz", "psych", "psyched", "textured", "tekstur"],
  warm: ["warm", "ciep", "blues", "vintage", "classic rock"],
  ambient: ["ambient", "space", "przestrz", "clean", "czyst", "ethereal"],
  heavy: ["heavy", "metal", "cięż", "distortion", "aggressive"],
} as const;

export function extractToneIntent(prompt: string) {
  const normalized = prompt.toLocaleLowerCase();
  const traits = Object.entries(keywordGroups)
    .filter(([, keywords]) => keywords.some((keyword) => normalized.includes(keyword)))
    .map(([trait]) => trait);

  return {
    language: /[ąćęłńóśźż]/i.test(prompt) ? "pl" : "en",
    traits,
    normalized,
  };
}

export function rankToneRecipes(
  prompt: string,
  recipes: readonly RecipeLike[],
  ownedGear: readonly OwnedGearLike[],
  feedback: readonly FeedbackLike[] = [],
) {
  const intent = extractToneIntent(prompt);
  const ownedTypes = new Set(
    ownedGear.flatMap((item) =>
      item.device.effectType ? [item.device.effectType.toLocaleLowerCase()] : [],
    ),
  );

  return recipes
    .map((recipe) => {
      const searchable = [
        recipe.name,
        recipe.goal,
        recipe.genre,
        recipe.character,
        recipe.description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase();
      const intentScore = intent.traits.reduce(
        (score, trait) => score + (searchable.includes(trait) ? 3 : 0),
        0,
      );
      const wordScore = intent.normalized
        .split(/\s+/)
        .filter((word) => word.length > 3 && searchable.includes(word)).length;
      const availableSteps = recipe.steps.filter((step) =>
        [step.effectType, ...step.alternatives].some((type) =>
          ownedTypes.has(type.toLocaleLowerCase()),
        ),
      ).length;
      const gearScore = recipe.steps.length ? (availableSteps / recipe.steps.length) * 6 : 0;
      const relevantFeedback = feedback.filter((item) => item.recipeId === recipe.id);
      const feedbackScore = relevantFeedback.reduce(
        (score, item) => score + (item.rating - 3) * 0.2 + (item.useful ? 0.25 : -0.5),
        0,
      );
      const missingGear = recipe.steps
        .filter(
          (step) =>
            ![step.effectType, ...step.alternatives].some((type) =>
              ownedTypes.has(type.toLocaleLowerCase()),
            ),
        )
        .map((step) => step.effectType);

      return {
        recipe,
        score: intentScore + wordScore + gearScore + feedbackScore,
        matchPercent: recipe.steps.length
          ? Math.round((availableSteps / recipe.steps.length) * 100)
          : 0,
        missingGear,
        reasons: recipe.steps.map((step) => step.explanation).filter(Boolean) as string[],
      };
    })
    .sort((a, b) => b.score - a.score);
}
