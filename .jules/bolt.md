## 2024-05-14 - React re-rendering with reconstructed properties
**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (e.g., observations) on every render.
**Action:** To optimize child components like `ObservationCard`, prefer memoizing expensive internal operations (like `JSON.parse`) using `useMemo` with primitive property dependencies (e.g., strings) rather than using `React.memo` on the entire component, which would be ineffective due to the recreated object references.
