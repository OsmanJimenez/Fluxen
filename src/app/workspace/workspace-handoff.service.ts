import { Injectable, signal } from '@angular/core';
import { ProcessingOutputItem } from '../core/models/task.model';

export interface WorkspaceTransferPayload {
  readonly files: readonly File[];
  readonly sourceToolId?: string;
  readonly sourceToolName?: string;
  readonly presetParams?: Readonly<Record<string, unknown>>;
}

@Injectable({ providedIn: 'root' })
export class WorkspaceHandoffService {
  private readonly pending = signal<WorkspaceTransferPayload | null>(null);

  setPendingFiles(files: readonly File[], sourceToolId?: string, sourceToolName?: string): void {
    this.pending.set({
      files: [...files],
      sourceToolId,
      sourceToolName,
    });
  }

  setTransfer(payload: WorkspaceTransferPayload): void {
    this.pending.set({
      files: [...payload.files],
      sourceToolId: payload.sourceToolId,
      sourceToolName: payload.sourceToolName,
      presetParams: payload.presetParams ? { ...payload.presetParams } : undefined,
    });
  }

  setFromOutputs(
    outputs: readonly ProcessingOutputItem[],
    sourceToolId: string,
    sourceToolName: string,
    presetParams?: Readonly<Record<string, unknown>>
  ): void {
    const files = outputs.map(
      (item) => new File([item.blob], item.fileName, { type: item.mimeType || item.blob.type })
    );
    this.setTransfer({
      files,
      sourceToolId,
      sourceToolName,
      presetParams,
    });
  }

  consumeTransfer(): WorkspaceTransferPayload | null {
    const payload = this.pending();
    this.pending.set(null);
    return payload;
  }

  consumePendingFiles(): readonly File[] {
    return this.consumeTransfer()?.files ?? [];
  }
}
