## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-03-03 - JSON.parse bailout in UI Components

**Learning:** The redundant `JSON.parse` bottleneck in UI components like `ObservationCard` for empty or trivial payloads (e.g., `[]`) causes noticeable thread blocking when scaling to hundreds of items.
**Action:** Create a fast-path bailout function for JSON array strings that returns `[]` immediately if the length is <= 2 or falsy.
