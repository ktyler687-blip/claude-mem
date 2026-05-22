1. **Optimize JSON parsing in `ObservationCard.tsx`**
   - The `Feed` component often recreates `observation` objects on every render, causing `ObservationCard` to re-run expensive `JSON.parse` operations repeatedly.
   - I will wrap the `JSON.parse` calls for `facts`, `concepts`, `files_read`, and `files_modified` in `useMemo` hooks, depending only on their primitive string values (`observation.facts`, etc.).
   - This aligns with the codebase learning to memoize expensive internal operations using primitive dependencies instead of wrapping the whole component in `React.memo`.

2. **Run tests to verify changes**
   - Run `bun test` to ensure tests are not failing beyond the baseline (91 fails).
   - Run build step if needed.

3. **Add journal entry to `.jules/bolt.md`**
   - Document the learning about React memoization strategy in this codebase (preferring internal `useMemo` over `React.memo` due to parent recreating object references).

4. **Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.**

5. **Submit PR**
   - Submit the PR with the required `⚡ Bolt: [performance improvement]` title and description format.
