## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - Array.includes vs Set.has inside loops

**Learning:** Using `Array.includes()` inside a loop over another array results in O(N*M) complexity, which can cause significant performance degradation when intersecting lists of IDs (e.g., from search filters and vector search results).
**Action:** Always convert the lookup array to a `Set` (e.g., `const lookupSet = new Set(array);`) outside the loop to achieve O(1) lookups, changing the overall complexity to O(M). Use an additional `Set` to track seen items for deduplication instead of `rankedArray.includes()`.
