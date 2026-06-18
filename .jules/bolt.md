## 2025-02-24 - React useMemo over React.memo for Object Reconstruction

**Learning:** In the React viewer (`src/ui/viewer/`), parent components like `Feed` often recreate item object references (like observations) on every render due to sorting/mapping. Attempting to optimize child components (`ObservationCard`) with `React.memo` is ineffective because the prop reference changes every time.
**Action:** Prefer memoizing the internal, expensive operations (such as `JSON.parse` on large strings) using `useMemo` with primitive string properties (e.g., `observation.facts`) as dependencies, rather than trying to memoize the entire component.

## 2025-02-24 - Avoid unapproved package modifications
**Learning:** Adding testing/benchmarking libraries (e.g., `mitata`) without instructions modifies `package.json`, which breaks strict boundary rules about dependencies. This also bloats the dependency tree and creates mess.
**Action:** Do not use `bun add` or install new benchmarking/testing libraries during the process. Keep temporary test scripts out of the repository structure. If you need to benchmark things, do it with native `performance.now()` in temporary standalone scripts and remove the scripts prior to code review or commit.
