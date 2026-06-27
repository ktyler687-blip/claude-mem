## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.
## 2025-02-24 - JSON Parsing Optimization with Bailouts
**Learning:** `JSON.parse` and `JSON.stringify` can be significant bottlenecks when mapping over arrays where modifications are infrequent. In `PaginationHelper.ts`, parsing large strings of file paths only to strip a substring, then re-stringifying them, incurs unnecessary CPU overhead when the target substring isn't even present.
**Action:** Always consider fast-path string checks (like `.includes()`) before parsing JSON, and track whether mapping operations actually change values to avoid redundant re-serialization.
