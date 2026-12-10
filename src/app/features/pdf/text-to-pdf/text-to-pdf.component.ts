import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { PAPER_SIZES, PaperSizePt } from '../../../infrastructure/pdf/pdf-lib-helpers';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TEXT_TO_PDF_DEFINITION } from './text-to-pdf.definition';
import { convertPlainTextToPdf } from './text-to-pdf.logic';

@Component({
  selector: 'fx-feat-text-to-pdf',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-to-pdf.component.html',
  styleUrl: './text-to-pdf.component.scss',
})
export class TextToPdfComponent {
  readonly definition = TEXT_TO_PDF_DEFINITION;
  readonly papers = PAPER_SIZES;

  readonly text = signal('Documento generado 100% localmente en Fluxen.\n\nSoporta múltiples párrafos y paginación automática.');
  readonly paperId = signal<PaperSizePt['id']>('A4');
  readonly fontSize = signal(11);
  readonly marginPt = signal(48);
  readonly lastPageCount = signal<number | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async generate(): Promise<void> {
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob, pageCount } = await convertPlainTextToPdf(this.text(), {
        paperId: this.paperId(),
        fontSize: this.fontSize(),
        marginPt: this.marginPt(),
      });
      this.lastPageCount.set(pageCount);
      triggerBlobDownload(blob, 'documento-texto.pdf');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar el PDF.');
    } finally {
      this.busy.set(false);
    }
  }

  onStr(t: { set(v: string): void }, e: Event): void { t.set((e.target as HTMLTextAreaElement).value); }
  onPaper(e: Event): void { this.paperId.set((e.target as HTMLSelectElement).value as PaperSizePt['id']); }
  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }
}
