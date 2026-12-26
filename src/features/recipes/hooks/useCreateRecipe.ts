import { toMessage } from "@/lib/errors";
import type { CreatedRecipe, NewRecipeInput } from "@/types/recipe";
import { useCallback, useEffect, useRef, useState } from "react";
import { recipeService } from "../services/recipeService";

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; recipe: CreatedRecipe; httpStatus: number }
  | { status: "error"; message: string };

export function useCreateRecipe() {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const isSubmittingRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const submit = useCallback(async (input: NewRecipeInput) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setState({ status: "submitting" });

    try {
      const { recipe, httpStatus } = await recipeService.create(input);
      if (isMountedRef.current) {
        setState({ status: "success", recipe, httpStatus });
      }
    } catch (e: unknown) {
      if (isMountedRef.current) {
        setState({ status: "error", message: toMessage(e) });
      }
    } finally {
      isSubmittingRef.current = false;
    }
  }, []);

  const reset = useCallback(() => {
    if (!isSubmittingRef.current) setState({ status: "idle" });
  }, []);

  return { state, submit, reset };
}
