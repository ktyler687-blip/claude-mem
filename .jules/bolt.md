## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.
## 2025-02-24 - Optimization Side-Effects

**Learning:** When attempting to run specific tests or type-checks for an optimization, using tools like `bun add -D @types/...` implicitly modifies `package.json`. This violates strict negative boundaries regarding dependency management.
**Action:** Be extremely cautious with package managers. Rely on the existing environment and dependencies provided by the project when testing and building optimizations, even if local type resolution fails in isolated tests, and prefer to verify with `bun run build` and the full `bun test` suite.
