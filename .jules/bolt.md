## 2024-05-22 - React Viewer Memoization Strategy
**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (e.g., observations) on every render. Wrapping child components in `React.memo` will not prevent re-renders because the object prop identity changes.
**Action:** To optimize child components, prefer memoizing expensive internal operations (like `JSON.parse`) using `useMemo` with primitive property dependencies (e.g., the raw JSON string) rather than using `React.memo` on the entire component.
