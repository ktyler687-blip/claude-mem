## 2024-04-30 - [Array Interpolation Anti-Pattern in Search]
**Learning:** The search manager was performing O(n^2) intersection tests across multiple IDs (arrays intersecting via Array.includes()). When scaling to thousands of document IDs during complex hybrid search queries, this would degrade performance noticeably.
**Action:** Replaced multiple instances of `ids.includes() && !rankedIds.includes()` with a `Set` (O(1) lookup), achieving significant intersection speedup while preserving original semantic ranking array order.
