## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.
## 2025-02-24 - Fast-path bailouts for JSON.parse in PaginationHelper
**Learning:** `JSON.parse` can become a significant bottleneck when called repeatedly on large strings or arrays, even if they often turn out to be empty or trivial (`"[]"` or `"[\"src/index.ts\"]"` where `projectName` is missing). The `stripProjectPaths` method in `PaginationHelper.ts` was doing full JSON parsing and mapping just to check if strings needed modifying.
**Action:** Always consider fast-path bailouts (like `length <= 2` for `[]` or `.includes(targetString)`) before running expensive operations like `JSON.parse` or Regex on data structures inside a map/loop.
