## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-03-09 - Avoid Unnecessary Array/String Serializations via `includes`
**Learning:** Utilities that parse JSON arrays, map over them, and stringify the results (like `PaginationHelper.stripProjectPaths`) suffer high overhead on every invocation even when no changes are made.
**Action:** Adding a fast-path string check (e.g. `!str.includes(target)`) and tracking an internal boolean (`changed`) during loops can completely avoid expensive `JSON.parse` and `JSON.stringify` calls when operations result in identical output.
