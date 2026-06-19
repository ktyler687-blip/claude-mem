## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - PaginationHelper Bailout via includes()

**Learning:** When dealing with stringified JSON structures where we need to process items based on an inclusion criteria (e.g. `stripProjectPaths` in `PaginationHelper.ts`), performing `JSON.parse`, mapping the objects, and `JSON.stringify` on strings that do not contain the target is extremely expensive.
**Action:** Use a fast-path bailout with a broad inclusion check (`!str.includes(target)`) before parsing JSON. This acts as a highly effective filter that drastically reduces compute cost with virtually zero overhead.
