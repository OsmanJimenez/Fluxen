import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { BlobReader, ZipReader } from '@zip.js/zip.js';
import { ArchiveEntryItem } from '../../core/preview/preview.model';
import { formatBytes, isSafeArchivePath } from '../../core/utilities/file-magic';

@Component({
  selector: 'fx-archive-explorer-preview',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-zip-exp">
      <div class="fx-row" style="justify-content: space-between;">
        <div class="fx-row">
          <strong>Explorador de contenido ZIP</strong>
          <atr-badge tone="info" appearance="soft" size="small">
            {{ selectedCount() }} / {{ entries().length }} seleccionados
          </atr-badge>
        </div>

        <div class="fx-row">
          <button type="button" atrButton appearance="outlined" size="small" (click)="selectAll(true)">
            Todos
          </button>
          <button type="button" atrButton appearance="text" size="small" (click)="selectAll(false)">
            Ninguno
          </button>
        </div>
      </div>

      @if (error()) {
        <div class="fx-alert fx-alert--danger">{{ error() }}</div>
      }

      @if (entries().length > 0) {
        <div class="fx-table-scroll">
          <table class="fx-zip-table">
            <thead>
              <tr>
                <th style="width: 36px;">Sel.</th>
                <th>Ruta en el archivo</th>
                <th>Original</th>
                <th>Comprimido</th>
                <th>Seguridad</th>
              </tr>
            </thead>
            <tbody>
              @for (item of entries(); track item.path; let idx = $index) {
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      [disabled]="!item.safe"
                      [checked]="item.selected"
                      [attr.aria-label]="'Seleccionar ' + item.path"
                      (change)="toggle(idx)"
                    />
                  </td>
                  <td class="fx-mono">{{ item.path }}</td>
                  <td class="fx-mono">{{ formatSize(item.size) }}</td>
                  <td class="fx-mono">{{ formatSize(item.compressedSize) }}</td>
                  <td>
                    <atr-badge [tone]="item.safe ? 'success' : 'error'" appearance="soft" size="small">
                      {{ item.safe ? 'Segura' : 'Bloqueada' }}
                    </atr-badge>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
  styles: `
    .fx-zip-exp {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }

    .fx-table-scroll {
      overflow: auto;
      max-height: 340px;
      border-radius: var(--fx-radius-md);
      border: 1px solid var(--fx-border);
    }

    .fx-zip-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.82rem;

      th,
      td {
        text-align: left;
        padding: 0.5rem 0.65rem;
        border-bottom: 1px solid var(--fx-border);
      }

      th {
        position: sticky;
        top: 0;
        background: var(--fx-bg-subtle);
        color: var(--fx-text-muted);
      }
    }
  `,
})
export class ArchiveExplorerPreviewComponent {
  readonly files = input<readonly File[]>([]);
  readonly selectedPathsChange = output<readonly string[]>();

  readonly entries = signal<readonly ArchiveEntryItem[]>([]);
  readonly error = signal<string | null>(null);
  readonly selectedCount = computed(() => this.entries().filter((e) => e.selected).length);

  constructor() {
    effect(() => {
      const f = this.files()[0];
      void this.inspectZip(f);
    });
  }

  toggle(index: number): void {
    this.entries.update((list) =>
      list.map((e, i) => (i === index && e.safe ? { ...e, selected: !e.selected } : e))
    );
    this.emitSelection();
  }

  selectAll(selected: boolean): void {
    this.entries.update((list) => list.map((e) => (e.safe ? { ...e, selected } : e)));
    this.emitSelection();
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }

  private async inspectZip(file: File | undefined): Promise<void> {
    this.error.set(null);
    this.entries.set([]);
    if (!file) return;

    const reader = new ZipReader(new BlobReader(file));
    try {
      const rawEntries = await reader.getEntries();
      const mapped: ArchiveEntryItem[] = rawEntries
        .filter((e) => !e.directory)
        .map((e) => {
          const safe = isSafeArchivePath(e.filename);
          return {
            path: e.filename,
            name: e.filename.split('/').pop() || e.filename,
            size: e.uncompressedSize,
            compressedSize: e.compressedSize,
            isDirectory: e.directory,
            safe,
            selected: safe,
          };
        });
      this.entries.set(mapped);
      this.emitSelection();
    } catch (err) {
      this.error.set(
        err instanceof Error
          ? `No se pudo leer el índice ZIP: ${err.message}`
          : 'No se pudo leer el contenido del archivo ZIP.'
      );
    } finally {
      await reader.close();
    }
  }

  private emitSelection(): void {
    this.selectedPathsChange.emit(this.entries().filter((e) => e.selected).map((e) => e.path));
  }
}
