## 2024-05-24 - Optimize Array Intersection
**Learning:** In loops processing search results and metadata intersections, using `Array.includes()` for deduplication creates O(N*M) or O(N^2) bottlenecks that degrade performance.
**Action:** Replace `Array.includes()` checks with `Set.has()` lookups in loops, using a separate `seen` or `ranked` Set to ensure O(1) time complexity for tracking uniqueness and deduplication, particularly in `SearchManager` and `HybridSearchStrategy`.
