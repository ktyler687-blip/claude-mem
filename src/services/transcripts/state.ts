import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { dirname } from 'path';
import { logger } from '../../utils/logger.js';

export interface TranscriptWatchState {
  offsets: Record<string, number>;
}

export async function loadWatchState(statePath: string): Promise<TranscriptWatchState> {
  try {
    // ⚡ Bolt Performance Optimization
    // Replaced synchronous `readFileSync` and `existsSync` with async `readFile`
    // Expected Impact: Prevents blocking the Node.js main thread during file I/O operations,
    // which is crucial for the event-driven watcher to remain responsive.
    const raw = await readFile(statePath, 'utf-8');
    const parsed = JSON.parse(raw) as TranscriptWatchState;
    if (!parsed.offsets) return { offsets: {} };
    return parsed;
  } catch (error: any) {
    if (error.code !== 'ENOENT') {
      logger.warn('TRANSCRIPT', 'Failed to load watch state, starting fresh', {
        statePath,
        error: error instanceof Error ? error.message : String(error)
      });
    }
    return { offsets: {} };
  }
}

export function saveWatchState(statePath: string, state: TranscriptWatchState): void {
  try {
    const dir = dirname(statePath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    writeFileSync(statePath, JSON.stringify(state, null, 2));
  } catch (error) {
    logger.warn('TRANSCRIPT', 'Failed to save watch state', {
      statePath,
      error: error instanceof Error ? error.message : String(error)
    });
  }
}
