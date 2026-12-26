export const QUICK_RECIPE_MINUTES = 30;

export function getTotalMinutes(
  prepTimeMinutes: number,
  cookTimeMinutes: number,
): number {
  return prepTimeMinutes + cookTimeMinutes;
}

export function isQuickRecipe(
  prepTimeMinutes: number,
  cookTimeMinutes: number,
): boolean {
  return (
    getTotalMinutes(prepTimeMinutes, cookTimeMinutes) <= QUICK_RECIPE_MINUTES
  );
}

export function formatDuration(totalMinutes: number): string {
  if (totalMinutes < 60) return `${totalMinutes} phút`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (minutes === 0) return `${hours} giờ`;
  return `${hours} giờ ${minutes} phút`;
}
