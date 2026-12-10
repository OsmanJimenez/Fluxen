import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { ZipArchiveEntryMeta } from '../../../infrastructure/archives/zip-reader';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ZIP_TOOL_DEFINITION } from './zip-tool.definition';
import {
  extractEntryFromArchive,
  filterZipEntries,
  loadZipArchiveEntries,
  repackSelectedEntries,
  summarizeZipEntries,
} from './zip-tool.logic';

@Component({
  selector: 'fx-feat-zip-tool',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './zip-tool.component.html',
  styleUrl: './zip-tool.component.scss',
})
export class ZipToolComponent {
  readonly definition = ZIP_TOOL_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly entries = signal<ZipArchiveEntryMeta[]>([]);
  readonly query = signal('');
  readonly selectedPaths = signal<ReadonlySet<string>>(new Set());
  readonly busyPath = signal<string | null>(null);
  readonly batchBusy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly filteredEntries = computed(() => filterZipEntries(this.entries(), this.query()));
  readonly summary = computed(() => summarizeZipEntries(this.entries()));
  readonly selectedCount = computed(() => this.selectedPaths().size);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      const list = await loadZipArchiveEntries(file);
      this.entries.set(list);
      this.selectedPaths.set(new Set(list.map((e) => e.filename)));
      this.sourceFile.set(file);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo leer el archivo ZIP.');
    } finally {
      input.value = '';
    }
  }

  onQueryInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  toggleSelection(path: string): void {
    this.selectedPaths.update((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  }

  selectAllFiltered(): void {
    this.selectedPaths.update((prev) => {
      const next = new Set(prev);
      for (const item of this.filteredEntries()) {
        next.add(item.filename);
      }
      return next;
    });
  }

  clearSelection(): void {
    this.selectedPaths.set(new Set());
  }

  async extractOne(entry: ZipArchiveEntryMeta): Promise<void> {
    const zip = this.sourceFile();
    if (!zip) return;
    this.busyPath.set(entry.filename);
    this.errorMessage.set(null);
    try {
      const { blob, downloadName } = await extractEntryFromArchive(zip, entry.filename);
      triggerBlobDownload(blob, downloadName);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al extraer el archivo.');
    } finally {
      this.busyPath.set(null);
    }
  }

  async downloadSelectedSubset(): Promise<void> {
    const zip = this.sourceFile();
    const paths = Array.from(this.selectedPaths());
    if (!zip || paths.length === 0) return;
    this.batchBusy.set(true);
    this.errorMessage.set(null);
    try {
      const out = await repackSelectedEntries(zip, paths);
      const base = zip.name.replace(/\.zip$/i, '');
      triggerBlobDownload(out, `${base}-selected.zip`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar el subconjunto.');
    } finally {
      this.batchBusy.set(false);
    }
  }

  formatSize(bytes: number): string {
    return bytes >= 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${bytes} B`;
  }

  reset(): void {
    this.sourceFile.set(null);
    this.entries.set([]);
    this.query.set('');
    this.selectedPaths.set(new Set());
    this.errorMessage.set(null);
  }
}
