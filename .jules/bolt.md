## 2024-05-18 - React Viewer Optimization
**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (e.g., observations) on every render, causing expensive child operations (like `JSON.parse` on large strings) to re-run unnecessarily.
**Action:** Prefer memoizing expensive internal operations using `useMemo` with primitive property dependencies (e.g. `observation.facts`) rather than trying to use `React.memo` on the entire component when parent component reference stability isn't guaranteed.
