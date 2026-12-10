import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { printCommercialDocument } from '../../../infrastructure/documents/commercial-doc-renderer';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTML_TO_PDF_DEFINITION } from './html-to-pdf.definition';
import { buildPrintableHtmlDocument, sanitizeHtmlForPrint } from './html-to-pdf.logic';

@Component({
  selector: 'fx-feat-html-to-pdf',
  standalone: true,
  imports: [AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './html-to-pdf.component.html',
  styleUrl: './html-to-pdf.component.scss',
})
export class HtmlToPdfComponent {
  readonly definition = HTML_TO_PDF_DEFINITION;
  readonly htmlSource = signal('<h1>Documento HTML</h1>\n<p>Edita este bloque y usa <strong>Imprimir / Guardar PDF</strong> para exportarlo sanitizado.</p>');
  readonly safePreview = computed(() => sanitizeHtmlForPrint(this.htmlSource()));

  onInput(e: Event): void { this.htmlSource.set((e.target as HTMLTextAreaElement).value); }

  printPdf(): void {
    printCommercialDocument(buildPrintableHtmlDocument(this.htmlSource()));
  }

  downloadHtml(): void {
    const doc = buildPrintableHtmlDocument(this.htmlSource());
    triggerBlobDownload(new Blob([doc], { type: 'text/html;charset=utf-8' }), 'documento-sanitizado.html');
  }
}
