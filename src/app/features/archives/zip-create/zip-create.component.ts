import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ZIP_CREATE_DEFINITION } from './zip-create.definition';
import {
  createArchiveFromFiles,
  normalizeZipFileName,
} from './zip-create.logic';

@Component({
  selector: 'fx-feat-zip-create',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './zip-create.component.html',
  styleUrl: './zip-create.component.scss',
})
export class ZipCreateComponent {
  readonly definition = ZIP_CREATE_DEFINITION;

  readonly files = signal<File[]>([]);
  readonly archiveName = signal('mi-paquete.zip');
  readonly folderPrefix = signal('');
  readonly busy = signal(false);
  readonly lastStats = signal<{ originalBytes: number; zipBytes: number } | null>(null);
  readonly errorMessage = signal<string | null>(null);

  readonly totalInputBytes = computed(() =>
    this.files().reduce((sum, f) => sum + f.size, 0),
  );

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const added = Array.from(input.files ?? []);
    if (added.length > 0) this.files.set([...this.files(), ...added]);
    input.value = '';
  }

  removeFile(idx: number): void {
    this.files.set(this.files().filter((_, i) => i !== idx));
  }

  async buildAndDownload(): Promise<void> {
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const res = await createArchiveFromFiles(this.files(), this.folderPrefix());
      this.lastStats.set({ originalBytes: res.originalBytes, zipBytes: res.zipBytes });
      triggerBlobDownload(res.blob, normalizeZipFileName(this.archiveName()));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al crear el ZIP.');
    } finally {
      this.busy.set(false);
    }
  }

  formatKb(b: number): string {
    return b >= 1024 * 1024 ? `${(b / (1024 * 1024)).toFixed(2)} MB` : b >= 1024 ? `${(b / 1024).toFixed(1)} KB` : `${b} B`;
  }

  clear(): void {
    this.files.set([]);
    this.lastStats.set(null);
    this.errorMessage.set(null);
  }
}
