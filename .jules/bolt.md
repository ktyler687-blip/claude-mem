## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - Fast-path bailout for JSON strings in PaginationHelper
**Learning:** In `PaginationHelper.ts`, the `stripProjectPaths` method blindly runs `JSON.parse`, loops, and `JSON.stringify` on large JSON string arrays of file paths, regardless of whether the path actually needs stripping. For most observations, the project root isn't present in the paths. Using `.includes()` on the raw string is a highly effective, readable optimization that bypasses the expensive JSON operations without relying on brittle Regex or sacrificing maintainability.
**Action:** When working with serialized JSON strings where a specific substring is the only trigger for modification, implement a `.includes()` fast-path check before executing expensive parse/stringify cycles.
