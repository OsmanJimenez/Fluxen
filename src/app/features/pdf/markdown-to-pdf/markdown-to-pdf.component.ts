import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKDOWN_TO_PDF_DEFINITION } from './markdown-to-pdf.definition';
import { convertMarkdownToPdf, renderMarkdownToHtml } from './markdown-to-pdf.logic';

@Component({
  selector: 'fx-feat-markdown-to-pdf',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markdown-to-pdf.component.html',
  styleUrl: './markdown-to-pdf.component.scss',
})
export class MarkdownToPdfComponent {
  readonly definition = MARKDOWN_TO_PDF_DEFINITION;
  readonly markdown = signal('# Informe Técnico\n\n## Resumen\nEste documento **Markdown** se convierte localmente a PDF.\n\n- Sin servidores\n- Vista previa instantánea');
  readonly previewHtml = computed(() => renderMarkdownToHtml(this.markdown()));
  readonly pageCount = signal<number | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onInput(e: Event): void { this.markdown.set((e.target as HTMLTextAreaElement).value); }

  async exportPdf(): Promise<void> {
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const res = await convertMarkdownToPdf(this.markdown());
      this.pageCount.set(res.pageCount);
      triggerBlobDownload(res.blob, 'markdown-document.pdf');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar PDF.');
    } finally {
      this.busy.set(false);
    }
  }
}
