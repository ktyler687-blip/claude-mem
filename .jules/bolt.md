## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.
## 2025-02-24 - O(n²) Set Lookup in Search Intersection

**Learning:** When intersecting and deduplicating array-based IDs (`intersectWithRanking` in `HybridSearchStrategy.ts`), using `!rankedIds.includes(chromaId)` array lookup scales at O(n²) causing performance bottlenecks.
**Action:** Always use a `Set` to track seen elements for O(1) deduplication to change complexity to O(n) without disrupting original array sorting order.
