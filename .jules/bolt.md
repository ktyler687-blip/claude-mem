## 2024-05-27 - Initializing Bolt Journal
**Learning:** Starting performance journal.
**Action:** Keep logging critical learnings.
## 2024-05-27 - Memoize JSON.parse in React loops
**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (e.g., observations) on every render, triggering full re-renders of child components like `ObservationCard`. Parsing `JSON` strings directly in the render body of these components can cause performance bottlenecks.
**Action:** When a child component relies on JSON parsing from props, wrap the `JSON.parse` operations in a `useMemo` hook, using primitive or string properties from the props (like `observation.facts`) as the dependency, rather than trying to `React.memo` the entire child component which might still receive new object references from the parent.
