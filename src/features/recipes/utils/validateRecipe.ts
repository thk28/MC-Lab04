import type { Difficulty, NewRecipeInput } from "@/types/recipe";

export type RawRecipeForm = {
  name: string;
  ingredientsText: string;
  instructionsText: string;
  prepText: string;
  cookText: string;
  servings: number;
  difficulty: Difficulty;
};

export type RecipeFormErrors = Partial<
  Record<
    | "name"
    | "ingredients"
    | "instructions"
    | "prepTimeMinutes"
    | "cookTimeMinutes"
    | "servings",
    string
  >
>;

export type ValidationResult =
  | { valid: true; value: NewRecipeInput }
  | { valid: false; errors: RecipeFormErrors };

export function parseLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function parseNonNegativeInteger(text: string): number | null {
  const trimmed = text.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const parsed = Number(trimmed);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

export function validateRecipe(form: RawRecipeForm): ValidationResult {
  const errors: RecipeFormErrors = {};

  const name = form.name.trim();
  if (name.length < 3) {
    errors.name = "Tên món phải có ít nhất 3 ký tự.";
  }

  const ingredients = parseLines(form.ingredientsText);
  if (ingredients.length < 2) {
    errors.ingredients =
      "Cần ít nhất 2 nguyên liệu (mỗi dòng một nguyên liệu).";
  }

  const instructions = parseLines(form.instructionsText);
  if (instructions.length < 1) {
    errors.instructions = "Cần ít nhất 1 bước thực hiện (mỗi dòng một bước).";
  }

  const prepTimeMinutes = parseNonNegativeInteger(form.prepText);
  if (
    prepTimeMinutes === null ||
    prepTimeMinutes < 0 ||
    prepTimeMinutes > 240
  ) {
    errors.prepTimeMinutes =
      "Thời gian chuẩn bị là số nguyên từ 0 đến 240 phút.";
  }

  const cookTimeMinutes = parseNonNegativeInteger(form.cookText);
  if (
    cookTimeMinutes === null ||
    cookTimeMinutes < 1 ||
    cookTimeMinutes > 480
  ) {
    errors.cookTimeMinutes = "Thời gian nấu là số nguyên từ 1 đến 480 phút.";
  }

  if (
    !Number.isInteger(form.servings) ||
    form.servings < 1 ||
    form.servings > 12
  ) {
    errors.servings = "Khẩu phần phải từ 1 đến 12 người.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    value: {
      name,
      ingredients,
      instructions,
      prepTimeMinutes: prepTimeMinutes as number,
      cookTimeMinutes: cookTimeMinutes as number,
      servings: form.servings,
      difficulty: form.difficulty,
    },
  };
}
