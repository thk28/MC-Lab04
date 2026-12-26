import { DIFFICULTY_LABEL } from "@/constants/options";
import { theme } from "@/constants/theme";
import type { RecipeSummary } from "@/types/recipe";
import {
    formatDuration,
    getTotalMinutes,
    isQuickRecipe,
} from "@/utils/formatTime";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type RecipeCardProps = {
  recipe: RecipeSummary;
  width: number;
  onPress: (id: number) => void;
};

export function RecipeCard({ recipe, width, onPress }: RecipeCardProps) {
  const totalMinutes = getTotalMinutes(
    recipe.prepTimeMinutes,
    recipe.cookTimeMinutes,
  );
  const quick = isQuickRecipe(recipe.prepTimeMinutes, recipe.cookTimeMinutes);

  return (
    <Pressable
      onPress={() => onPress(recipe.id)}
      style={({ pressed }) => [
        styles.card,
        { width },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: recipe.image }} style={styles.image} />
        {quick && (
          <View style={styles.quickBadge}>
            <Text style={styles.quickText}>Nhanh</Text>
          </View>
        )}
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.name}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {recipe.cuisine} · {DIFFICULTY_LABEL[recipe.difficulty]}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          ⏱ {formatDuration(totalMinutes)}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.kcal}>{recipe.caloriesPerServing} kcal</Text>
          <Text style={styles.rating}>★ {recipe.rating.toFixed(1)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: "hidden",
  },
  pressed: { opacity: 0.78 },
  imageWrap: {
    position: "relative",
    width: "100%",
    height: 120,
    backgroundColor: theme.colors.skeleton,
  },
  image: { width: "100%", height: 120, resizeMode: "cover" },
  quickBadge: {
    position: "absolute",
    top: theme.spacing.sm,
    left: theme.spacing.sm,
    backgroundColor: theme.colors.quickBg,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 3,
    borderRadius: theme.radius.pill,
  },
  quickText: { fontSize: 11, fontWeight: "700", color: theme.colors.white },
  body: { padding: theme.spacing.sm, gap: theme.spacing.xs },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.text,
    minHeight: 36,
  },
  meta: { fontSize: 12, color: theme.colors.muted },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
  },
  kcal: { fontSize: 12, fontWeight: "700", color: theme.colors.primary },
  rating: { fontSize: 12, fontWeight: "700", color: theme.colors.star },
});
