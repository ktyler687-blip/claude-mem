## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-06-20 - Fast-path Bailouts for Expensive String/JSON Operations
**Learning:** In utility functions dealing with large arrays or expensive string operations like `JSON.parse` (e.g., `stripProjectPaths`), a broad inclusion check (like `.includes()`) can serve as an incredibly effective fast-path bailout. If a string doesn't even contain the target pattern, the expensive operations can be skipped entirely, yielding 10x performance improvements in tight loops.
**Action:** Always consider fast-path string checks before falling back to `JSON.parse` or iterating arrays to modify elements within strings.
