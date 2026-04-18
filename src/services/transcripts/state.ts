import { access, readFile, writeFile, mkdir } from 'fs/promises';
import { writeFileSync } from 'fs';
import { dirname } from 'path';
import { logger } from '../../utils/logger.js';

export interface TranscriptWatchState {
  offsets: Record<string, number>;
}

export async function loadWatchState(statePath: string): Promise<TranscriptWatchState> {
  try {
    try {
      await access(statePath);
    } catch {
      return { offsets: {} };
    }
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

export async function saveWatchState(statePath: string, state: TranscriptWatchState): Promise<void> {
  try {
    const dir = dirname(statePath);
    try {
      await access(dir);
    } catch {
      await mkdir(dir, { recursive: true });
    }
    // writeFileSync to prevent concurrent write corruption
    writeFileSync(statePath, JSON.stringify(state, null, 2));
  } catch (error) {
    logger.warn('TRANSCRIPT', 'Failed to save watch state', {
      statePath,
      error: error instanceof Error ? error.message : String(error)
    });
  }
}
