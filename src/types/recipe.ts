export type Difficulty = "Easy" | "Medium" | "Hard";

export type MealType =
  | "all"
  | "breakfast"
  | "lunch"
  | "dinner"
  | "snack"
  | "dessert"
  | "appetizer"
  | "beverage";

export type SortOption = "default" | "name" | "calories" | "rating";

export interface RecipeSummary {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: Difficulty;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  caloriesPerServing: number;
  rating: number;
}

export interface Recipe extends RecipeSummary {
  ingredients: string[];
  instructions: string[];
  servings: number;
  tags: string[];
  mealType: string[];
  reviewCount: number;
}

export interface RecipeListResponse {
  recipes: unknown[];
  total: number;
  skip: number;
  limit: number;
}

export type RecipeQuery =
  | { kind: "all"; sort: SortOption }
  | { kind: "search"; keyword: string; sort: SortOption }
  | {
      kind: "mealType";
      mealType: Exclude<MealType, "all">;
      sort: SortOption;
    };

export interface NewRecipeInput {
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: Difficulty;
}

export interface CreatedRecipe {
  id: number;
  name: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isDifficulty(value: unknown): value is Difficulty {
  return value === "Easy" || value === "Medium" || value === "Hard";
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

export function isRecipeListResponse(
  value: unknown,
): value is RecipeListResponse {
  if (!isRecord(value)) return false;
  return (
    Array.isArray(value.recipes) &&
    typeof value.total === "number" &&
    typeof value.skip === "number" &&
    typeof value.limit === "number"
  );
}

export function isRecipeSummary(value: unknown): value is RecipeSummary {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.image === "string" &&
    typeof value.cuisine === "string" &&
    isDifficulty(value.difficulty) &&
    typeof value.prepTimeMinutes === "number" &&
    typeof value.cookTimeMinutes === "number" &&
    typeof value.caloriesPerServing === "number" &&
    typeof value.rating === "number"
  );
}

export function isRecipe(value: unknown): value is Recipe {
  if (!isRecipeSummary(value)) return false;
  const v = value as unknown as Record<string, unknown>;
  return (
    isStringArray(v.ingredients) &&
    isStringArray(v.instructions) &&
    typeof v.servings === "number" &&
    isStringArray(v.tags) &&
    isStringArray(v.mealType) &&
    typeof v.reviewCount === "number"
  );
}

export function isCreatedRecipe(value: unknown): value is CreatedRecipe {
  if (!isRecord(value)) return false;
  return typeof value.id === "number" && typeof value.name === "string";
}
