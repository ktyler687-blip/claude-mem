## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - Optimizing JSON Serialization in Array Mapping

**Learning:** When mapping over an array of objects/strings to apply a transformation (e.g., stripping project paths in `PaginationHelper.ts`), unconditionally re-serializing the array via `JSON.stringify` creates unnecessary garbage collection overhead and cpu cycles when the elements weren't actually changed. Furthermore, parsing a JSON string to begin with can be entirely skipped with a fast-path inclusion check (e.g., `!str.includes(target)`) if the operation depends on the presence of a specific substring.
**Action:** When working with JSON payload modifications in tight loops or paginated helpers, implement a fast-path bailout using `.includes()` to skip parsing entirely if possible. Once parsed, use a boolean flag (e.g., `let changed = false;`) during `.map()` iterations. If no elements are modified, return the original raw string instead of allocating a new string with `JSON.stringify()`.
