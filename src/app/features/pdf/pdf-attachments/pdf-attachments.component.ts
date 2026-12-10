import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_ATTACHMENTS_DEFINITION } from './pdf-attachments.definition';
import { extractPdfAttachments, PdfEmbeddedAttachment } from './pdf-attachments.logic';

@Component({
  selector: 'fx-feat-pdf-attachments',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-attachments.component.html',
  styleUrl: './pdf-attachments.component.scss',
})
export class PdfAttachmentsComponent {
  readonly definition = PDF_ATTACHMENTS_DEFINITION;
  readonly attachments = signal<PdfEmbeddedAttachment[]>([]);
  readonly inspected = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.attachments.set(await extractPdfAttachments(f));
      this.inspected.set(true);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al leer adjuntos del PDF.');
    } finally {
      i.value = '';
    }
  }

  download(att: PdfEmbeddedAttachment): void {
    triggerBlobDownload(att.blob, att.name);
  }
}
