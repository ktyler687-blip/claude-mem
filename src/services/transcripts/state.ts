import { readFile, writeFile, mkdir, stat } from 'fs/promises';
import { dirname } from 'path';
import { logger } from '../../utils/logger.js';

export interface TranscriptWatchState {
  offsets: Record<string, number>;
}

async function fileExists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

export async function loadWatchState(statePath: string): Promise<TranscriptWatchState> {
  try {
    if (!(await fileExists(statePath))) {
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
    if (!(await fileExists(dir))) {
      await mkdir(dir, { recursive: true });
    }
    await writeFile(statePath, JSON.stringify(state, null, 2));
  } catch (error) {
    logger.warn('TRANSCRIPT', 'Failed to save watch state', {
      statePath,
      error: error instanceof Error ? error.message : String(error)
    });
  }
}
