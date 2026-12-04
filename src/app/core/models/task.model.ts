import { EngineOutputFile, EngineProgress } from './engine.model';

export type TaskStatus = 'idle' | 'running' | 'completed' | 'error' | 'cancelled';

export interface ProcessingOutputItem extends EngineOutputFile {
  readonly id: string;
  readonly objectUrl: string;
  readonly originalSizeBytes?: number;
}

export interface ProcessingTaskState {
  readonly id: string;
  readonly toolId: string;
  readonly status: TaskStatus;
  readonly progress: EngineProgress;
  readonly startedAt: number | null;
  readonly durationMs: number | null;
  readonly inputTotalBytes: number;
  readonly outputTotalBytes: number;
  readonly outputs: readonly ProcessingOutputItem[];
  readonly summary: Readonly<Record<string, string | number>>;
  readonly warnings: readonly string[];
  readonly report: unknown;
  readonly errorMessage: string | null;
}

