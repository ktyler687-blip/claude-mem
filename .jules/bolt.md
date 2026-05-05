## 2024-05-05 - Avoid React.memo when parent recreates object references
**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (e.g., observations via mapping/combining arrays) on every render. This renders `React.memo` on child components ineffective.
**Action:** To optimize child components in this context, prefer memoizing expensive internal operations (like `JSON.parse`) using `useMemo` with primitive property dependencies (e.g., `observation.facts`) rather than using `React.memo` on the entire component.
