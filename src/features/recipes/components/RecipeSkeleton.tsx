import { theme } from "@/constants/theme";
import { StyleSheet, View } from "react-native";

type RecipeSkeletonProps = {
  cardWidth: number;
  count?: number;
};

function SkeletonCard({ width }: { width: number }) {
  return (
    <View style={[styles.card, { width }]}>
      <View style={styles.image} />
      <View style={styles.body}>
        <View style={[styles.line, { width: "85%" }]} />
        <View style={[styles.line, { width: "60%" }]} />
        <View style={[styles.line, { width: "45%" }]} />
      </View>
    </View>
  );
}

export function RecipeSkeleton({ cardWidth, count = 6 }: RecipeSkeletonProps) {
  return (
    <View style={styles.grid}>
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} width={cardWidth} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.md,
  },
  card: {
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: "hidden",
  },
  image: { width: "100%", height: 120, backgroundColor: theme.colors.skeleton },
  body: { padding: theme.spacing.sm, gap: theme.spacing.sm },
  line: {
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.skeleton,
  },
});
