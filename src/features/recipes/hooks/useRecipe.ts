import { isAbortError, toMessage } from "@/lib/errors";
import type { Recipe } from "@/types/recipe";
import { useCallback, useEffect, useState } from "react";
import { recipeService } from "../services/recipeService";

export type RecipeState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; recipe: Recipe };

export function useRecipe(id: number) {
  const [state, setState] = useState<RecipeState>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  const [prevId, setPrevId] = useState(id);
  if (id !== prevId) {
    setPrevId(id);
    setState({ status: "loading" });
  }

  useEffect(() => {
    const controller = new AbortController();

    recipeService
      .get(id, controller.signal)
      .then((recipe) => setState({ status: "success", recipe }))
      .catch((e: unknown) => {
        if (!isAbortError(e)) {
          setState({ status: "error", message: toMessage(e) });
        }
      });

    return () => controller.abort();
  }, [id, reloadKey]);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    setReloadKey((current) => current + 1);
  }, []);

  return { state, retry };
}
