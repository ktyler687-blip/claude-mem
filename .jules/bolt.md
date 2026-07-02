## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - DRY Principles vs Micro-Optimizations in Array Mapping

**Learning:** When attempting to avoid stringify allocations during `.map()` operations over an array, I initially inlined the path-stripping logic directly in the callback to check if a change occurred and set a boolean flag, avoiding a function call to an existing utility `this.stripProjectPath`. The code review highlighted that this duplicates logic, violates DRY, and sacrifices maintainability for a negligible micro-optimization.
**Action:** When optimizing loop callbacks to detect changes, always prefer reusing existing utility functions (e.g., `const stripped = this.stripProjectPath(p, projectName); if (stripped !== p) changed = true; return stripped;`) rather than inlining their logic to save a function call. Readability and DRY principles supersede such micro-optimizations.
