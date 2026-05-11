## 2024-05-11 - Memoizing React components with unstable references
**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (e.g., observations) on every render. Using `React.memo` on the child component is less effective if the object reference changes frequently.
**Action:** To optimize child components in this scenario, prefer memoizing expensive internal operations (like `JSON.parse`) using `useMemo` with primitive property dependencies rather than using `React.memo` on the entire component.
