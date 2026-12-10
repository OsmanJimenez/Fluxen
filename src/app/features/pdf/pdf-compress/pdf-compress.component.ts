import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_COMPRESS_DEFINITION } from './pdf-compress.definition';
import { optimizePdfStructure, PdfCompressResult } from './pdf-compress.logic';

@Component({
  selector: 'fx-feat-pdf-compress',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-compress.component.html',
  styleUrl: './pdf-compress.component.scss',
})
export class PdfCompressComponent {
  readonly definition = PDF_COMPRESS_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly stripMetadata = signal(true);
  readonly result = signal<PdfCompressResult | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.result.set(null); this.errorMessage.set(null); } i.value = ''; }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      this.result.set(await optimizePdfStructure(f, this.stripMetadata()));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al optimizar el PDF.');
    } finally {
      this.busy.set(false);
    }
  }

  download(): void {
    const f = this.sourceFile();
    const r = this.result();
    if (f && r) triggerBlobDownload(r.blob, `${f.name.replace(/\.pdf$/i, '')}-optimized.pdf`);
  }

  fmtKb(b: number): string { return `${(b / 1024).toFixed(1)} KB`; }
}
