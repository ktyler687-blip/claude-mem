## 2025-05-01 - Optimizing ID Intersection
**Learning:** `Array.includes` inside a loop for ID intersection (`O(N*M)`) was observed in several places (`SearchManager.ts`, `HybridSearchStrategy.ts`). It should be optimized by using a `Set` for `O(1)` lookups. `Set` lookup scales better, especially for `100` elements in Chroma results vs potentially larger arrays of metadata IDs.
**Action:** Always convert lookup arrays to `Set`s before checking for membership within a loop.
