import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { ZipArchiveEntryMeta } from '../../../infrastructure/archives/zip-reader';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ZIP_EXTRACT_DEFINITION } from './zip-extract.definition';
import {
  extractSingleFileFromZip,
  inspectZipForExtraction,
} from './zip-extract.logic';

@Component({
  selector: 'fx-feat-zip-extract',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './zip-extract.component.html',
  styleUrl: './zip-extract.component.scss',
})
export class ZipExtractComponent {
  readonly definition = ZIP_EXTRACT_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly entries = signal<ZipArchiveEntryMeta[]>([]);
  readonly busyPath = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      this.entries.set(await inspectZipForExtraction(file));
      this.sourceFile.set(file);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo abrir el ZIP.');
    } finally {
      input.value = '';
    }
  }

  async extractOne(entry: ZipArchiveEntryMeta): Promise<void> {
    const zip = this.sourceFile();
    if (!zip) return;
    this.busyPath.set(entry.filename);
    this.errorMessage.set(null);
    try {
      const { blob, downloadName } = await extractSingleFileFromZip(zip, entry.filename);
      triggerBlobDownload(blob, downloadName);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al extraer el archivo.');
    } finally {
      this.busyPath.set(null);
    }
  }

  formatKb(b: number): string {
    return b >= 1024 ? `${(b / 1024).toFixed(1)} KB` : `${b} B`;
  }

  clear(): void {
    this.sourceFile.set(null);
    this.entries.set([]);
    this.errorMessage.set(null);
  }
}
