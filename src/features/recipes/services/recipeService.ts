import { SORT_PARAMS } from "@/constants/options";
import { getJson, postJsonWithStatus } from "@/lib/http";
import { withRetry } from "@/lib/retry";
import {
  isCreatedRecipe,
  isRecipe,
  isRecipeListResponse,
  isRecipeSummary,
  type CreatedRecipe,
  type NewRecipeInput,
  type Recipe,
  type RecipeQuery,
  type RecipeSummary,
  type SortOption,
} from "@/types/recipe";

export const PAGE_SIZE = 10;

const LIST_FIELDS =
  "name,image,cuisine,difficulty,prepTimeMinutes,cookTimeMinutes,caloriesPerServing,rating";

export type RecipePage = {
  items: RecipeSummary[];
  total: number;
};

export type CreateRecipeResult = {
  recipe: CreatedRecipe;
  httpStatus: number;
};

function pathFor(query: RecipeQuery): string {
  switch (query.kind) {
    case "all":
      return "/recipes?";
    case "search":
      return `/recipes/search?q=${encodeURIComponent(query.keyword)}&`;
    case "mealType":
      return `/recipes/meal-type/${encodeURIComponent(query.mealType)}?`;
    default: {
      const _exhaustive: never = query;
      return _exhaustive;
    }
  }
}

function sortQueryString(sort: SortOption): string {
  if (sort === "default") return "";
  const { sortBy, order } = SORT_PARAMS[sort];
  return `&sortBy=${encodeURIComponent(sortBy)}&order=${order}`;
}

export const recipeService = {
  async list(
    query: RecipeQuery,
    skip: number,
    signal?: AbortSignal,
  ): Promise<RecipePage> {
    const url = `${pathFor(query)}limit=${PAGE_SIZE}&skip=${skip}&select=${LIST_FIELDS}${sortQueryString(query.sort)}`;
    const data = await withRetry(() => getJson<unknown>(url, signal));
    if (!isRecipeListResponse(data)) {
      throw new Error("Dữ liệu công thức không đúng định dạng.");
    }
    return {
      items: data.recipes.filter(isRecipeSummary),
      total: data.total,
    };
  },

  async get(id: number, signal?: AbortSignal): Promise<Recipe> {
    const data = await withRetry(() =>
      getJson<unknown>(`/recipes/${id}`, signal),
    );
    if (!isRecipe(data)) {
      throw new Error("Dữ liệu chi tiết công thức không đúng định dạng.");
    }
    return data;
  },

  async create(
    input: NewRecipeInput,
    signal?: AbortSignal,
  ): Promise<CreateRecipeResult> {
    const result = await postJsonWithStatus<unknown>(
      "/recipes/add",
      input,
      signal,
    );
    if (!isCreatedRecipe(result.data)) {
      throw new Error("Phản hồi tạo công thức không đúng định dạng.");
    }
    return { recipe: result.data, httpStatus: result.status };
  },
};
