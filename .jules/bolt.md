## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.
## 2025-02-24 - Fast-Path Bailout on JSON Array Strings

**Learning:** When dealing with stringified JSON arrays (like those in `PaginationHelper.ts`) that only need processing if they contain a specific substring (e.g., stripping a `projectName`), falling back immediately to `JSON.parse` is extremely expensive and causes a bottleneck. This is because parsing, mapping over the array, and re-serializing it via `JSON.stringify` allocates new objects and strings unnecessarily.
**Action:** Use a fast-path bailout via `.includes(targetSubstring)` before parsing. Additionally, during array mapping, track whether any actual modifications occurred with a `changed` flag. If no items were altered, return the original string instead of re-serializing an identical array.
