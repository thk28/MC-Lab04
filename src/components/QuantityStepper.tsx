import { theme } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

type QuantityStepperProps = {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
};

export function QuantityStepper({
  value,
  min = 1,
  max,
  onChange,
}: QuantityStepperProps) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => onChange(value - 1)}
        disabled={value <= min}
        style={[styles.button, value <= min && styles.disabled]}
      >
        <Text style={styles.sign}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        onPress={() => onChange(value + 1)}
        disabled={value >= max}
        style={[styles.button, value >= max && styles.disabled]}
      >
        <Text style={styles.sign}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: theme.spacing.md },
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primarySoft,
  },
  disabled: { opacity: 0.4 },
  sign: { fontSize: 22, fontWeight: "700", color: theme.colors.primary },
  value: {
    minWidth: 32,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
  },
});
