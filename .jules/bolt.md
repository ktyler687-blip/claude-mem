## 2026-05-29 - Optimize JSON.parse in React
**Learning:** In React components like `ObservationCard`, doing expensive synchronous operations like `JSON.parse` directly in the render body causes UI jank, especially when there's local state changes like toggling.
**Action:** Use `useMemo` for expensive parsing operations (like `JSON.parse`) that rely on stable props.
