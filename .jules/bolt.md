## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.
## 2025-02-24 - Fast-path bailout for JSON parsing
**Learning:** The `PaginationHelper` processes large amounts of stringified JSON objects (`files_read`, `files_modified`) when paginating results. It was previously calling `JSON.parse` unconditionally to map over the arrays to strip project names, even when the array strings didn't contain the project names.
**Action:** Before running expensive operations like `JSON.parse` on large strings in tight loops, check if a fast-path bailout is possible using string operations like `.includes()`.
