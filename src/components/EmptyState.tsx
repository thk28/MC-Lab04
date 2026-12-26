import { theme } from "@/constants/theme";
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type EmptyStateProps = {
  icon?: string;
  title: string;
  message?: string;
  action?: ReactNode;
};

export function EmptyState({ icon, title, message, action }: EmptyStateProps) {
  return (
    <View style={styles.box}>
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={styles.title}>{title}</Text>
      {message && <Text style={styles.message}>{message}</Text>}
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: "center", padding: 32, gap: theme.spacing.md },
  icon: { fontSize: 40 },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
    textAlign: "center",
  },
  message: { color: theme.colors.muted, textAlign: "center", lineHeight: 20 },
});
