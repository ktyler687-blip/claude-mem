## 2026-05-30 - [Memoize JSON Parsing in React Parent/Child Iteration]
**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (e.g., observations) on every render.
**Action:** To optimize child components, prefer memoizing expensive internal operations (like `JSON.parse`) using `useMemo` with primitive property dependencies rather than using `React.memo` on the entire component.
