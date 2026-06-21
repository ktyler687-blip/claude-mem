## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - Fast-Path Bailouts for JSON Operations

**Learning:** Unnecessary calls to `JSON.parse` and `JSON.stringify` on large arrays/strings inside hot-paths or iteration blocks (like `PaginationHelper.stripProjectPaths`) can introduce noticeable performance drag. However, simply avoiding `JSON.parse` if the result is going to be stringified anyway isn't enough if the data inherently needs to be mapped.
**Action:** Before parsing JSON that is intended for mutation, first check if the payload requires mutation. A fast, strict string `.includes()` (e.g. `!filePathsStr.includes(projectName)`) can preempt the entire parsing, mutation, and stringification process effectively. Implement these early exits on string payloads where applicable.
