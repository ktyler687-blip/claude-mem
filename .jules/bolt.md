## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - Optimize PaginationHelper JSON parsing
**Learning:** In backend data processing (`PaginationHelper.ts`), redundant operations like mapping over parsed JSON arrays and stringifying the identical result can be a significant bottleneck for strings with no actual replacements. Adding `.includes` fast path bailouts and tracking `changed` state across mapping can lead to substantial performance gains (e.g. 10x improvement).
**Action:** Identify expensive parsing/serialization loops and check if they perform no-op work on untouched data. Implement fast paths such as primitive inclusion checks and early returns when no transformations are required.
