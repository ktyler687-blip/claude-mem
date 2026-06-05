## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - O(n²) array `.includes()` in loops vs O(n) `Set.has()`

**Learning:** Using `Array.includes()` inside a loop over another collection leads to an O(n*m) complexity. In `intersectWithRanking` (HybridSearchStrategy), this was used for deduplicating items while building the ranked list.
**Action:** Always use a `Set` (e.g. `seenIds = new Set()`) to track already-processed IDs. Checking `seen.has(id)` provides O(1) lookup, turning the intersection into an efficient O(m) operation.
