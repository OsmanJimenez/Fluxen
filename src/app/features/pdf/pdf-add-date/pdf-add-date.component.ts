import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_ADD_DATE_DEFINITION } from './pdf-add-date.definition';
import { StampCorner, stampDateOnPdf } from './pdf-add-date.logic';

@Component({
  selector: 'fx-feat-pdf-add-date',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-add-date.component.html',
  styleUrl: './pdf-add-date.component.scss',
})
export class PdfAddDateComponent {
  readonly definition = PDF_ADD_DATE_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly dateText = signal(new Date().toISOString().slice(0, 10));
  readonly corner = signal<StampCorner>('top-right');
  readonly fontSize = signal(10);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onDate(e: Event): void { this.dateText.set((e.target as HTMLInputElement).value); }
  onCorner(e: Event): void { this.corner.set((e.target as HTMLSelectElement).value as StampCorner); }
  onSize(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.fontSize.set(v); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await stampDateOnPdf(f, this.dateText(), this.corner(), this.fontSize());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-dated.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al estampar la fecha.');
    } finally {
      this.busy.set(false);
    }
  }
}
