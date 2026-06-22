/**
 * Data manipulation utility functions
 * Used for merging and deduplicating real-time and paginated data
 */

/**
 * Merge real-time SSE items with paginated items, removing duplicates by ID
 * Callers should pre-filter liveItems by project when a filter is active.
 *
 * @param liveItems - Items from SSE stream (pre-filtered if needed)
 * @param paginatedItems - Items from pagination API
 * @returns Merged and deduplicated array
 */
export function mergeAndDeduplicateByProject<T extends { id: number; project?: string }>(
  liveItems: T[],
  paginatedItems: T[]
): T[] {
  // Fast path: avoid Set allocation and filtering if either array is empty.
  // We must return a new array to maintain React state immutability.
  if (liveItems.length === 0) {
    return [...paginatedItems];
  }
  if (paginatedItems.length === 0) {
    return [...liveItems];
  }

  // Deduplicate by ID
  const seen = new Set<number>();
  return [...liveItems, ...paginatedItems].filter(item => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}
