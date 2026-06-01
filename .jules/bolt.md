## 2026-06-01 - Memoization in UI Viewer Components
**Learning:** In the React viewer (e.g., `Feed.tsx`), parent components may recreate object references (like observations) on every render, causing expensive child operations like `JSON.parse()` to run repeatedly.
**Action:** Use `useMemo` with primitive property dependencies (e.g., string fields like `observation.facts`) instead of relying on `React.memo` for the entire component when object references are not stable.
