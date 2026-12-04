import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WorkspaceHandoffService {
  private readonly pendingFiles = signal<readonly File[]>([]);

  setPendingFiles(files: readonly File[]): void {
    this.pendingFiles.set([...files]);
  }

  consumePendingFiles(): readonly File[] {
    const files = this.pendingFiles();
    this.pendingFiles.set([]);
    return files;
  }
}

