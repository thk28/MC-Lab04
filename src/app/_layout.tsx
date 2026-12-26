import { theme } from "@/constants/theme";
import { router, Stack } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTransparent: false,
        headerStyle: { backgroundColor: theme.colors.background },
        headerTintColor: theme.colors.primary,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "CampusChef",
          headerRight: () => (
            <Pressable
              onPress={() => router.push("/new")}
              hitSlop={8}
              style={({ pressed }) => [
                styles.addBtn,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.addText}>+ Thêm</Text>
            </Pressable>
          ),
        }}
      />
      <Stack.Screen
        name="recipe/[id]"
        options={{ title: "Chi tiết công thức", headerBackTitle: "Công thức" }}
      />
      <Stack.Screen
        name="new"
        options={{ title: "Thêm công thức", headerBackTitle: "Quay lại" }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  addBtn: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 6,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primarySoft,
  },
  pressed: { opacity: 0.65 },
  addText: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.primary,
  },
});
