## 2026-03-28 - Async Refactoring Node.js Race Condition
**Learning:** Checking for file existence before reading with `existsSync` is an anti-pattern as it leaves an unnecessary blocking file system call on the event loop and leaves an inherent TOCTOU (Time of Check, Time of Use) race condition.
**Action:** When migrating from `readFileSync` to `await readFile`, drop the existence check and catch the `ENOENT` error directly.
