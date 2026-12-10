import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { ZipArchiveEntryMeta } from '../../../infrastructure/archives/zip-reader';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ZIP_BROWSER_DEFINITION } from './zip-browser.definition';
import {
  browseZipFile,
  filterZipEntries,
  summarizeZipEntries,
} from './zip-browser.logic';

@Component({
  selector: 'fx-feat-zip-browser',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './zip-browser.component.html',
  styleUrl: './zip-browser.component.scss',
})
export class ZipBrowserComponent {
  readonly definition = ZIP_BROWSER_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly entries = signal<ZipArchiveEntryMeta[]>([]);
  readonly query = signal('');
  readonly errorMessage = signal<string | null>(null);

  readonly summary = computed(() => summarizeZipEntries(this.entries()));
  readonly filteredEntries = computed(() => filterZipEntries(this.entries(), this.query()));

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      this.entries.set(await browseZipFile(file));
      this.sourceFile.set(file);
      this.query.set('');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo leer el archivo ZIP.');
    } finally {
      input.value = '';
    }
  }

  formatBytes(b: number): string {
    if (b >= 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(2)} MB`;
    if (b >= 1024) return `${(b / 1024).toFixed(1)} KB`;
    return `${b} B`;
  }

  clear(): void {
    this.sourceFile.set(null);
    this.entries.set([]);
    this.query.set('');
  }
}
