## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.
## 2025-02-24 - JSON Parsing Allocation Optimization
**Learning:** Redundant `JSON.stringify()` calls on unmodified arrays create unnecessary GC pressure and CPU overhead, especially when parsing and re-serializing many JSON payloads in list endpoints.
**Action:** When mapping over JSON strings where modifications are rare (like `PaginationHelper.stripProjectPaths`), implement a fast-path `.includes()` check to bypass parsing entirely, and track modifications with a boolean flag to return the original unparsed string if no actual mutations occurred.
