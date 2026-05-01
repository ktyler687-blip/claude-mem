import { existsSync, writeFileSync, mkdirSync } from 'fs';
import { readFile, access } from 'fs/promises';
import { dirname } from 'path';
import { logger } from '../../utils/logger.js';

export interface TranscriptWatchState {
  offsets: Record<string, number>;
}

export async function loadWatchState(statePath: string): Promise<TranscriptWatchState> {
  try {
    try {
      // ⚡ Bolt Optimization: Switched from existsSync to access to prevent event loop blocking
      await access(statePath);
    } catch {
      return { offsets: {} };
    }
    // ⚡ Bolt Optimization: Switched from readFileSync to readFile to prevent event loop blocking
    const raw = await readFile(statePath, 'utf-8');
    const parsed = JSON.parse(raw) as TranscriptWatchState;
    if (!parsed.offsets) return { offsets: {} };
    return parsed;
  } catch (error) {
    logger.warn('TRANSCRIPT', 'Failed to load watch state, starting fresh', {
      statePath,
      error: error instanceof Error ? error.message : String(error)
    });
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
