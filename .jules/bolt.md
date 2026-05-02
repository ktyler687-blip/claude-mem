## 2025-05-02 - O(N*M) array intersections in Hybrid Search logic
**Learning:** The previous implementation of `HybridSearchStrategy` and `SearchManager` intersected `chromaResults.ids` and `metadataIds` using `!rankedIds.includes(chromaId)` within the main loop to deduplicate. Since `includes()` has $O(N)$ lookup time on an Array, this led to an overall $O(N \cdot M)$ complexity when ranking IDs.
**Action:** Always prefer converting array inputs to a `Set` for deduplication and lookups within tight loops ($O(1)$ lookups per item instead).
