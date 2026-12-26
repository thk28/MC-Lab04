import type { ChipOption } from "@/components/ChipGroup";
import type { Difficulty, MealType, SortOption } from "@/types/recipe";

export const MEAL_TYPES: ChipOption<MealType>[] = [
  { value: "all", label: "Tất cả" },
  { value: "breakfast", label: "Bữa sáng" },
  { value: "lunch", label: "Bữa trưa" },
  { value: "dinner", label: "Bữa tối" },
  { value: "snack", label: "Ăn vặt" },
  { value: "dessert", label: "Tráng miệng" },
  { value: "appetizer", label: "Khai vị" },
  { value: "beverage", label: "Đồ uống" },
];

export const SORT_OPTIONS: ChipOption<SortOption>[] = [
  { value: "default", label: "Mặc định" },
  { value: "name", label: "Tên A→Z" },
  { value: "calories", label: "Ít calo" },
  { value: "rating", label: "Điểm cao" },
];

export const SORT_PARAMS: Record<
  Exclude<SortOption, "default">,
  { sortBy: string; order: "asc" | "desc" }
> = {
  name: { sortBy: "name", order: "asc" },
  calories: { sortBy: "caloriesPerServing", order: "asc" },
  rating: { sortBy: "rating", order: "desc" },
};

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  Easy: "Dễ",
  Medium: "Vừa",
  Hard: "Khó",
};

export const DIFFICULTY_OPTIONS: ChipOption<Difficulty>[] = [
  { value: "Easy", label: DIFFICULTY_LABEL.Easy },
  { value: "Medium", label: DIFFICULTY_LABEL.Medium },
  { value: "Hard", label: DIFFICULTY_LABEL.Hard },
];
