import { isAbortError, toMessage } from "@/lib/errors";
import type { RecipeQuery, RecipeSummary } from "@/types/recipe";
import { useCallback, useEffect, useRef, useState } from "react";
import { recipeService } from "../services/recipeService";

export type LoadStatus = "loading" | "success" | "error";

export function useRecipes(query: RecipeQuery) {
  const [items, setItems] = useState<RecipeSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null);
  const [serverExhausted, setServerExhausted] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const loadingMoreRef = useRef(false);
  const moreControllerRef = useRef<AbortController | null>(null);

  const [prevQuery, setPrevQuery] = useState(query);
  if (query !== prevQuery) {
    setPrevQuery(query);
    setItems([]);
    setTotal(0);
    setStatus("loading");
    setError(null);
    setLoadMoreError(null);
    setIsLoadingMore(false);
    setServerExhausted(false);
  }

  useEffect(() => {
    const controller = new AbortController();
    moreControllerRef.current?.abort();
    moreControllerRef.current = null;
    loadingMoreRef.current = false;

    async function loadFirstPage() {
      try {
        const page = await recipeService.list(query, 0, controller.signal);
        setItems(page.items);
        setTotal(page.total);
        setLoadMoreError(null);
        setIsLoadingMore(false);
        setServerExhausted(page.items.length === 0);
        setStatus("success");
      } catch (e: unknown) {
        if (isAbortError(e)) return;
        setError(toMessage(e));
        setStatus("error");
      } finally {
        if (!controller.signal.aborted) setIsRefreshing(false);
      }
    }

    loadFirstPage();
    return () => {
      controller.abort();
      moreControllerRef.current?.abort();
      moreControllerRef.current = null;
      loadingMoreRef.current = false;
    };
  }, [query, reloadKey]);

  const hasMore = !serverExhausted && items.length < total;

  const loadMore = useCallback(async () => {
    if (loadingMoreRef.current || !hasMore || status !== "success") return;
    loadingMoreRef.current = true;
    const controller = new AbortController();
    moreControllerRef.current = controller;
    setIsLoadingMore(true);
    setLoadMoreError(null);

    try {
      const page = await recipeService.list(
        query,
        items.length,
        controller.signal,
      );
      if (page.items.length === 0) {
        setServerExhausted(true);
      } else {
        setItems((prev) => [...prev, ...page.items]);
      }
      setTotal(page.total);
    } catch (e: unknown) {
      if (!isAbortError(e)) setLoadMoreError(toMessage(e));
    } finally {
      if (moreControllerRef.current === controller) {
        moreControllerRef.current = null;
        loadingMoreRef.current = false;
        setIsLoadingMore(false);
      }
    }
  }, [hasMore, status, query, items.length]);

  const retry = useCallback(() => {
    setError(null);
    setLoadMoreError(null);
    setStatus("loading");
    setReloadKey((current) => current + 1);
  }, []);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    setReloadKey((current) => current + 1);
  }, []);

  return {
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
  };
}
