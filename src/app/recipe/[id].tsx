import { RecipeDetailScreen } from "@/features/recipes/RecipeDetailScreen";
import { Redirect, useLocalSearchParams } from "expo-router";

export default function RecipeRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const rawId = Array.isArray(id) ? id[0] : id;
  const recipeId = Number(rawId);

  if (
    !rawId ||
    !/^\d+$/.test(rawId) ||
    !Number.isInteger(recipeId) ||
    recipeId <= 0
  ) {
    return <Redirect href="/" />;
  }

  return <RecipeDetailScreen id={recipeId} />;
}
