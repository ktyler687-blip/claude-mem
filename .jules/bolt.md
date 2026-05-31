## 2024-05-31 - [Memoize JSON.parse in React Components Rendering Feed Items]
**Learning:** In the React viewer, parent components like `Feed` often recreate item object references (e.g., observations) on every render. Relying on `React.memo` on child components might not be sufficient if props change references.
**Action:** To optimize child components, prefer memoizing expensive internal operations (like `JSON.parse`) using `useMemo` with primitive property dependencies rather than using `React.memo` on the entire component.
