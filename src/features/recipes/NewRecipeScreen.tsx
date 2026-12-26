import { AppButton } from "@/components/AppButton";
import { ChipGroup } from "@/components/ChipGroup";
import { QuantityStepper } from "@/components/QuantityStepper";
import { DIFFICULTY_OPTIONS } from "@/constants/options";
import { theme } from "@/constants/theme";
import type { Difficulty } from "@/types/recipe";
import { router } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useCreateRecipe } from "./hooks/useCreateRecipe";
import { validateRecipe, type RecipeFormErrors } from "./utils/validateRecipe";

export function NewRecipeScreen() {
  const [name, setName] = useState("");
  const [ingredientsText, setIngredientsText] = useState("");
  const [instructionsText, setInstructionsText] = useState("");
  const [prepText, setPrepText] = useState("10");
  const [cookText, setCookText] = useState("15");
  const [servings, setServings] = useState(2);
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy");
  const [errors, setErrors] = useState<RecipeFormErrors>({});

  const { state, submit, reset } = useCreateRecipe();
  const isSubmitting = state.status === "submitting";

  function clearFieldError(field: keyof RecipeFormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit() {
    const result = validateRecipe({
      name,
      ingredientsText,
      instructionsText,
      prepText,
      cookText,
      servings,
      difficulty,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    submit(result.value);
  }

  function handleAddAnother() {
    setName("");
    setIngredientsText("");
    setInstructionsText("");
    setPrepText("10");
    setCookText("15");
    setServings(2);
    setDifficulty("Easy");
    setErrors({});
    reset();
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {state.status === "success" && (
          <View style={styles.successBox}>
            <Text style={styles.successTitle}>
              ✓ Gửi công thức thành công (HTTP {state.httpStatus})
            </Text>
            <Text style={styles.successBody}>
              Server đã nhận món &quot;{state.recipe.name}&quot; với id ={" "}
              {state.recipe.id}. (DummyJSON chỉ giả lập nên không lưu vĩnh
              viễn.)
            </Text>
            <View style={styles.successActions}>
              <AppButton title="Thêm món khác" onPress={handleAddAnother} />
              <AppButton
                title="Về danh sách"
                variant="outline"
                onPress={() => router.back()}
              />
            </View>
          </View>
        )}

        {state.status === "error" && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{state.message}</Text>
          </View>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Tên món *</Text>
          <TextInput
            value={name}
            onChangeText={(text) => {
              setName(text);
              clearFieldError("name");
            }}
            placeholder="Ví dụ: Phở bò"
            placeholderTextColor={theme.colors.muted}
            style={[styles.input, errors.name && styles.inputError]}
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Nguyên liệu * (mỗi dòng một mục)</Text>
          <TextInput
            value={ingredientsText}
            onChangeText={(text) => {
              setIngredientsText(text);
              clearFieldError("ingredients");
            }}
            placeholder={"Bánh phở 200g\nThịt bò 150g"}
            placeholderTextColor={theme.colors.muted}
            multiline
            textAlignVertical="top"
            style={[
              styles.input,
              styles.textarea,
              errors.ingredients && styles.inputError,
            ]}
          />
          {errors.ingredients && (
            <Text style={styles.errorText}>{errors.ingredients}</Text>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Các bước * (mỗi dòng một bước)</Text>
          <TextInput
            value={instructionsText}
            onChangeText={(text) => {
              setInstructionsText(text);
              clearFieldError("instructions");
            }}
            placeholder={
              "Ninh nước dùng với gừng nướng\nChần bánh phở và thịt bò"
            }
            placeholderTextColor={theme.colors.muted}
            multiline
            textAlignVertical="top"
            style={[
              styles.input,
              styles.textarea,
              errors.instructions && styles.inputError,
            ]}
          />
          {errors.instructions && (
            <Text style={styles.errorText}>{errors.instructions}</Text>
          )}
        </View>

        <View style={styles.row}>
          <View style={[styles.field, styles.flex]}>
            <Text style={styles.label}>Chuẩn bị (phút) *</Text>
            <TextInput
              value={prepText}
              onChangeText={(text) => {
                setPrepText(text);
                clearFieldError("prepTimeMinutes");
              }}
              keyboardType="number-pad"
              placeholder="0–240"
              placeholderTextColor={theme.colors.muted}
              style={[
                styles.input,
                errors.prepTimeMinutes && styles.inputError,
              ]}
            />
            {errors.prepTimeMinutes && (
              <Text style={styles.errorText}>{errors.prepTimeMinutes}</Text>
            )}
          </View>

          <View style={[styles.field, styles.flex]}>
            <Text style={styles.label}>Nấu (phút) *</Text>
            <TextInput
              value={cookText}
              onChangeText={(text) => {
                setCookText(text);
                clearFieldError("cookTimeMinutes");
              }}
              keyboardType="number-pad"
              placeholder="1–480"
              placeholderTextColor={theme.colors.muted}
              style={[
                styles.input,
                errors.cookTimeMinutes && styles.inputError,
              ]}
            />
            {errors.cookTimeMinutes && (
              <Text style={styles.errorText}>{errors.cookTimeMinutes}</Text>
            )}
          </View>
        </View>

        <View style={styles.stepperRow}>
          <Text style={styles.label}>Khẩu phần (1–12)</Text>
          <QuantityStepper
            value={servings}
            min={1}
            max={12}
            onChange={(next) => {
              setServings(next);
              clearFieldError("servings");
            }}
          />
        </View>
        {errors.servings && (
          <Text style={styles.errorText}>{errors.servings}</Text>
        )}

        <View style={styles.field}>
          <Text style={styles.label}>Độ khó</Text>
          <ChipGroup
            options={DIFFICULTY_OPTIONS}
            selected={difficulty}
            onSelect={setDifficulty}
          />
        </View>

        <AppButton
          title={isSubmitting ? "Đang gửi..." : "Gửi công thức"}
          onPress={handleSubmit}
          disabled={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 48,
  },
  field: { gap: theme.spacing.xs },
  row: { flexDirection: "row", gap: theme.spacing.md },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: theme.spacing.xs,
  },
  label: { fontSize: 15, fontWeight: "700", color: theme.colors.text },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
    fontSize: 15,
    color: theme.colors.text,
  },
  textarea: { minHeight: 96 },
  inputError: { borderColor: theme.colors.danger },
  errorText: { fontSize: 13, color: theme.colors.danger },
  errorBanner: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.dangerSoft,
    borderWidth: 1,
    borderColor: theme.colors.danger,
  },
  successBox: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.successSoft,
    borderWidth: 1,
    borderColor: theme.colors.success,
    gap: theme.spacing.sm,
  },
  successTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.colors.success,
  },
  successBody: { fontSize: 14, color: theme.colors.text, lineHeight: 20 },
  successActions: { gap: theme.spacing.sm, marginTop: theme.spacing.xs },
});
