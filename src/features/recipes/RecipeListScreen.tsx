import { AppButton } from "@/components/AppButton";
import { ChipGroup } from "@/components/ChipGroup";
import { EmptyState } from "@/components/EmptyState";
import { SearchBar } from "@/components/SearchBar";
import { MEAL_TYPES, SORT_OPTIONS } from "@/constants/options";
import { theme } from "@/constants/theme";
import { useDebounce } from "@/hooks/useDebounce";
import type { MealType, RecipeQuery, SortOption } from "@/types/recipe";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { ListFooter } from "./components/ListFooter";
import { RecipeCard } from "./components/RecipeCard";
import { RecipeSkeleton } from "./components/RecipeSkeleton";
import { useRecipes } from "./hooks/useRecipes";

type ActiveFilter =
  | { kind: "all" }
  | { kind: "search"; keyword: string }
  | { kind: "mealType"; mealType: Exclude<MealType, "all"> };

export function RecipeListScreen() {
  const { width } = useWindowDimensions();
  const cardWidth = Math.floor(
    (width - theme.spacing.lg * 2 - theme.spacing.md) / 2,
  );

  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState<SortOption>("default");
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>({
    kind: "all",
  });

  const trimmedKeyword = keyword.trim();
  const debouncedKeyword = useDebounce(trimmedKeyword, 400);

  useEffect(() => {
    if (debouncedKeyword.length < 2) return;
    if (trimmedKeyword !== debouncedKeyword) return;
    setActiveFilter((prev) =>
      prev.kind === "search" && prev.keyword === debouncedKeyword
        ? prev
        : { kind: "search", keyword: debouncedKeyword },
    );
  }, [debouncedKeyword, trimmedKeyword]);

  const query = useMemo<RecipeQuery>(() => {
    switch (activeFilter.kind) {
      case "all":
        return { kind: "all", sort };
      case "search":
        return { kind: "search", keyword: activeFilter.keyword, sort };
      case "mealType":
        return { kind: "mealType", mealType: activeFilter.mealType, sort };
    }
  }, [activeFilter, sort]);

  function handleKeywordChange(text: string) {
    setKeyword(text);
    if (text.trim().length === 0) {
      setActiveFilter((prev) =>
        prev.kind === "search" ? { kind: "all" } : prev,
      );
    }
  }

  function handleMealTypeSelect(nextMeal: MealType) {
    setKeyword("");
    setActiveFilter(
      nextMeal === "all"
        ? { kind: "all" }
        : { kind: "mealType", mealType: nextMeal },
    );
  }

  function clearFilters() {
    setKeyword("");
    setActiveFilter({ kind: "all" });
    setSort("default");
  }

  function openRecipe(id: number) {
    router.push({ pathname: "/recipe/[id]", params: { id: String(id) } });
  }

  const {
    items,
    total,
    status,
    error,
    isRefreshing,
    isLoadingMore,
    loadMoreError,
    hasMore,
    retry,
    refresh,
    loadMore,
  } = useRecipes(query);

  const selectedMeal: MealType =
    trimmedKeyword.length > 0
      ? "all"
      : activeFilter.kind === "mealType"
        ? activeFilter.mealType
        : "all";

  const isTooShort = trimmedKeyword.length === 1;
  const isWaitingSearch =
    trimmedKeyword.length >= 2 && trimmedKeyword !== debouncedKeyword;

  function renderEmpty() {
    if (status === "loading") return <RecipeSkeleton cardWidth={cardWidth} />;
    if (status === "error") {
      return (
        <EmptyState
          icon="📡"
          title="Không tải được công thức"
          message={error ?? undefined}
          action={<AppButton title="Thử lại" onPress={retry} />}
        />
      );
    }
    return (
      <EmptyState
        icon="🍳"
        title="Không có công thức phù hợp"
        message={
          query.kind === "search"
            ? `Không tìm thấy công thức cho "${query.keyword}".`
            : query.kind === "mealType"
              ? "Chưa có công thức phù hợp cho bữa ăn này."
              : "Hiện chưa có công thức nào."
        }
        action={
          <AppButton
            title="Xóa bộ lọc"
            variant="outline"
            onPress={clearFilters}
          />
        }
      />
    );
  }

  const summaryText = isWaitingSearch
    ? "Đang chờ bạn gõ xong..."
    : status === "success"
      ? `Hiển thị ${items.length}/${total} công thức`
      : " ";

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.list}
      numColumns={2}
      columnWrapperStyle={styles.column}
      data={status === "success" ? items : []}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <RecipeCard recipe={item} width={cardWidth} onPress={openRecipe} />
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={styles.header}>
          <SearchBar
            value={keyword}
            onChangeText={handleKeywordChange}
            placeholder="Tìm món ăn (từ 2 ký tự)..."
          />
          {isTooShort && (
            <Text style={styles.hint}>Nhập ít nhất 2 ký tự để tìm</Text>
          )}
          <ChipGroup
            options={MEAL_TYPES}
            selected={selectedMeal}
            onSelect={handleMealTypeSelect}
          />
          <ChipGroup
            options={SORT_OPTIONS}
            selected={sort}
            onSelect={setSort}
          />
          <Text style={styles.muted}>{summaryText}</Text>
        </View>
      }
      ListEmptyComponent={renderEmpty()}
      ListFooterComponent={
        status === "success" && items.length > 0 ? (
          <ListFooter
            isLoadingMore={isLoadingMore}
            hasMore={hasMore}
            error={loadMoreError}
            onRetry={loadMore}
          />
        ) : undefined
      }
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      refreshing={isRefreshing}
      onRefresh={refresh}
      initialNumToRender={6}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  list: { padding: theme.spacing.lg, flexGrow: 1 },
  column: { gap: theme.spacing.md },
  separator: { height: theme.spacing.md },
  header: { gap: theme.spacing.sm, marginBottom: theme.spacing.md },
  hint: { fontSize: 13, color: theme.colors.primary, fontWeight: "600" },
  muted: { fontSize: 13, color: theme.colors.muted },
});
