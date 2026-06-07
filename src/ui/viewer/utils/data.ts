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
  // Deduplicate by ID
  const seen = new Set<number>();
  const result: T[] = [];

  // Use direct loops and push instead of [...live, ...paginated].filter()
  // This avoids allocating multiple intermediate arrays
  for (let i = 0; i < liveItems.length; i++) {
    const item = liveItems[i];
    if (!seen.has(item.id)) {
      seen.add(item.id);
      result.push(item);
    }
  }

  for (let i = 0; i < paginatedItems.length; i++) {
    const item = paginatedItems[i];
    if (!seen.has(item.id)) {
      seen.add(item.id);
      result.push(item);
    }
  }

  return result;
}
