import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_PAGE_NUMBERS_DEFINITION } from './pdf-page-numbers.definition';
import { addPdfPageNumbers, PageNumberFormat, PageNumberPos } from './pdf-page-numbers.logic';

@Component({
  selector: 'fx-feat-pdf-page-numbers',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-page-numbers.component.html',
  styleUrl: './pdf-page-numbers.component.scss',
})
export class PdfPageNumbersComponent {
  readonly definition = PDF_PAGE_NUMBERS_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly format = signal<PageNumberFormat>('of-total');
  readonly position = signal<PageNumberPos>('bottom-center');
  readonly startAt = signal(1);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onFmt(e: Event): void { this.format.set((e.target as HTMLSelectElement).value as PageNumberFormat); }
  onPos(e: Event): void { this.position.set((e.target as HTMLSelectElement).value as PageNumberPos); }
  onStart(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.startAt.set(Math.max(1, Math.round(v))); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await addPdfPageNumbers(f, this.format(), this.position(), this.startAt());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-numbered.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al numerar páginas.');
    } finally {
      this.busy.set(false);
    }
  }
}
