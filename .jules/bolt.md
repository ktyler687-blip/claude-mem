## 2024-05-19 - Transcript Watcher Async Initialization
**Learning:** Synchronous file I/O operations (`readFileSync`, `existsSync`) in CLI commands or background watcher initializers (`loadTranscriptWatchConfig`, `loadWatchState`) block the Node.js event loop unnecessarily.
**Action:** When performing file reads during initialization or setup, always use asynchronous `fs/promises.readFile` and handle `ENOENT` natively instead of `existsSync` checks. Additionally, remove I/O from class constructors, deferring it to an asynchronous `start()` method.
