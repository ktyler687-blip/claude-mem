## 2025-02-14 - Asynchronous Initialization for Transcript Watcher
**Learning:** Initializing long-running services (like TranscriptWatcher) with synchronous I/O operations (`readFileSync` for state and config) in constructors can momentarily block the Node event loop, leading to potential latency during application startup or service reload.
**Action:** Move I/O operations out of constructors into asynchronous `start()` or `init()` methods, and use `fs/promises` to read files concurrently when initializing state or configuration for new modules or services in the application.
