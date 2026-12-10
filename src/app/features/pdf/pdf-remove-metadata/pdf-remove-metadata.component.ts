import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_REMOVE_METADATA_DEFINITION } from './pdf-remove-metadata.definition';
import { stripPdfMetadata } from './pdf-remove-metadata.logic';

@Component({
  selector: 'fx-feat-pdf-remove-metadata',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-remove-metadata.component.html',
  styleUrl: './pdf-remove-metadata.component.scss',
})
export class PdfRemoveMetadataComponent {
  readonly definition = PDF_REMOVE_METADATA_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly doneInfo = signal<string | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.doneInfo.set(null); this.errorMessage.set(null); } i.value = ''; }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob, hadXmp } = await stripPdfMetadata(f);
      this.doneInfo.set(hadXmp ? 'Metadatos Info y flujo XMP eliminados.' : 'Metadatos del diccionario Info eliminados.');
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-clean.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al limpiar metadatos.');
    } finally {
      this.busy.set(false);
    }
  }
}
