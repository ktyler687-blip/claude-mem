## 2025-04-14 - O(N^2) Array Includes Bottleneck in Intersections
**Learning:** Hybrid search merges large arrays of metadata IDs and Chroma DB IDs. Array `.includes` lookups on these arrays created O(N^2) bottlenecks when intersecting ranked results.
**Action:** Use a `Set` for intersection checks instead. Replaced array `.includes` inside loops with O(1) `Set.has` lookups, providing ~50x speedups for large arrays (from ~131ms to ~2.6ms for 10000 items).
