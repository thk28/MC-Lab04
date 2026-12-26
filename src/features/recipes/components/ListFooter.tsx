import { AppButton } from "@/components/AppButton";
import { theme } from "@/constants/theme";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

type ListFooterProps = {
  isLoadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  onRetry: () => void;
};

export function ListFooter({
  isLoadingMore,
  hasMore,
  error,
  onRetry,
}: ListFooterProps) {
  if (isLoadingMore) {
    return (
      <View style={styles.box}>
        <ActivityIndicator color={theme.colors.primary} />
        <Text style={styles.muted}>Đang tải thêm...</Text>
      </View>
    );
  }
  if (error !== null) {
    return (
      <View style={styles.box}>
        <Text style={styles.error}>{error}</Text>
        <AppButton
          title="Tải lại trang này"
          variant="outline"
          onPress={onRetry}
        />
      </View>
    );
  }
  if (!hasMore) {
    return (
      <View style={styles.box}>
        <Text style={styles.muted}>— Đã xem hết công thức —</Text>
      </View>
    );
  }
  return <View style={styles.spacer} />;
}

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.xl,
  },
  spacer: { height: theme.spacing.xl },
  muted: { color: theme.colors.muted },
  error: { color: theme.colors.danger, textAlign: "center" },
});
