## 2025-05-18 - Avoid Redundant Parsing in Render using useMemo
**Learning:** In highly nested or frequently re-rendered React components like `ObservationCard` that heavily rely on parsed JSON values for rendering content, synchronous parsing of complex properties (e.g., stringified arrays) during the render cycle can cause performance bottlenecks.
**Action:** Use `useMemo` to cache the parsed output of expensive or repeated computations like `JSON.parse` that only depend on un-changing prop properties. This helps to short-circuit redundant calculations across updates.
