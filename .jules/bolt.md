## 2026-04-18 - Async File Writing Corrupts Transcript State
**Learning:** In the TranscriptWatcher, dynamically tailing files and emitting events causes highly concurrent state updates. Converting `saveWatchState` from `writeFileSync` to `fs/promises.writeFile` causes a critical race condition where concurrent atomic writes interleave and wipe out the state JSON file, resetting offsets to 0.
**Action:** When refactoring I/O loops to be asynchronous, keep hot-path state commits synchronous (using `writeFileSync`) unless a mutex or write queue is implemented to serialize the writes.
