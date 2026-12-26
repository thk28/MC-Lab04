import { AppButton } from "@/components/AppButton";
import { EmptyState } from "@/components/EmptyState";
import { DIFFICULTY_LABEL } from "@/constants/options";
import { theme } from "@/constants/theme";
import type { Recipe } from "@/types/recipe";
import {
    formatDuration,
    getTotalMinutes,
    isQuickRecipe,
} from "@/utils/formatTime";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useRecipe } from "./hooks/useRecipe";

type RecipeDetailScreenProps = {
  id: number;
};

export function RecipeDetailScreen({ id }: RecipeDetailScreenProps) {
  const { state, retry } = useRecipe(id);

  switch (state.status) {
    case "loading":
      return (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.muted}>Đang tải công thức #{id}...</Text>
        </View>
      );
    case "error":
      return (
        <View style={styles.center}>
          <EmptyState
            icon="📡"
            title="Không tải được công thức"
            message={state.message}
            action={<AppButton title="Thử lại" onPress={retry} />}
          />
        </View>
      );
    case "success":
      return <RecipeDetailView recipe={state.recipe} />;
  }
}

function RecipeDetailView({ recipe }: { recipe: Recipe }) {
  const totalMinutes = getTotalMinutes(
    recipe.prepTimeMinutes,
    recipe.cookTimeMinutes,
  );
  const quick = isQuickRecipe(recipe.prepTimeMinutes, recipe.cookTimeMinutes);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: recipe.image }} style={styles.image} />
        {quick && (
          <View style={styles.quickBadge}>
            <Text style={styles.quickText}>Nhanh</Text>
          </View>
        )}
      </View>

      <Text style={styles.title}>{recipe.name}</Text>
      <Text style={styles.muted}>
        {recipe.cuisine} · ★ {recipe.rating.toFixed(1)} ({recipe.reviewCount}{" "}
        đánh giá)
      </Text>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Tổng thời gian</Text>
          <Text style={styles.statValue}>{formatDuration(totalMinutes)}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Độ khó</Text>
          <Text style={styles.statValue}>
            {DIFFICULTY_LABEL[recipe.difficulty]}
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Khẩu phần</Text>
          <Text style={styles.statValue}>{recipe.servings} phần</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Năng lượng</Text>
          <Text style={styles.statValue}>{recipe.caloriesPerServing} kcal</Text>
        </View>
      </View>

      <Text style={styles.muted}>
        Chuẩn bị: {formatDuration(recipe.prepTimeMinutes)} · Nấu:{" "}
        {formatDuration(recipe.cookTimeMinutes)}
      </Text>

      {(recipe.tags.length > 0 || recipe.mealType.length > 0) && (
        <View style={styles.tagWrap}>
          {recipe.mealType.map((meal) => (
            <Text key={`meal-${meal}`} style={styles.mealChip}>
              {meal}
            </Text>
          ))}
          {recipe.tags.map((tag) => (
            <Text key={`tag-${tag}`} style={styles.tagChip}>
              #{tag}
            </Text>
          ))}
        </View>
      )}

      <Text style={styles.section}>
        Nguyên liệu ({recipe.ingredients.length})
      </Text>
      <View style={styles.card}>
        {recipe.ingredients.map((item, index) => (
          <Text key={`${index}-${item}`} style={styles.body}>
            • {item}
          </Text>
        ))}
      </View>

      <Text style={styles.section}>
        Các bước thực hiện ({recipe.instructions.length})
      </Text>
      <View style={styles.steps}>
        {recipe.instructions.map((step, index) => (
          <View key={`${index}-${step}`} style={styles.stepRow}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepNum}>{index + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 48,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  imageWrap: {
    position: "relative",
    borderRadius: theme.radius.md,
    overflow: "hidden",
    backgroundColor: theme.colors.skeleton,
  },
  image: { width: "100%", height: 240, resizeMode: "cover" },
  quickBadge: {
    position: "absolute",
    top: theme.spacing.md,
    left: theme.spacing.md,
    backgroundColor: theme.colors.quickBg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 4,
    borderRadius: theme.radius.pill,
  },
  quickText: { fontSize: 12, fontWeight: "700", color: theme.colors.white },
  title: { fontSize: 24, fontWeight: "800", color: theme.colors.text },
  muted: { color: theme.colors.muted, fontSize: 14 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm },
  statBox: {
    flexGrow: 1,
    minWidth: "45%",
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 2,
  },
  statLabel: { fontSize: 12, color: theme.colors.muted },
  statValue: { fontSize: 16, fontWeight: "700", color: theme.colors.text },
  tagWrap: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm },
  mealChip: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.primary,
    backgroundColor: theme.colors.primarySoft,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 4,
    borderRadius: theme.radius.pill,
    overflow: "hidden",
  },
  tagChip: {
    fontSize: 12,
    color: theme.colors.muted,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 4,
    borderRadius: theme.radius.pill,
    overflow: "hidden",
  },
  section: {
    fontSize: 18,
    fontWeight: "800",
    color: theme.colors.text,
    marginTop: theme.spacing.xs,
  },
  card: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  body: { fontSize: 15, lineHeight: 22, color: theme.colors.text },
  steps: { gap: theme.spacing.sm },
  stepRow: {
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNum: { color: theme.colors.white, fontWeight: "700", fontSize: 13 },
  stepText: { flex: 1, fontSize: 15, lineHeight: 22, color: theme.colors.text },
});
