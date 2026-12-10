import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_WATERMARK_DEFINITION } from './pdf-watermark.definition';
import { applyPdfTextWatermark } from './pdf-watermark.logic';

@Component({
  selector: 'fx-feat-pdf-watermark',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-watermark.component.html',
  styleUrl: './pdf-watermark.component.scss',
})
export class PdfWatermarkComponent {
  readonly definition = PDF_WATERMARK_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly text = signal('CONFIDENCIAL');
  readonly fontSize = signal(48);
  readonly opacity = signal(0.25);
  readonly angleDeg = signal(45);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onText(e: Event): void { this.text.set((e.target as HTMLInputElement).value); }
  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await applyPdfTextWatermark(f, {
        text: this.text(),
        fontSize: this.fontSize(),
        opacity: this.opacity(),
        angleDeg: this.angleDeg(),
      });
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-watermarked.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al aplicar marca de agua.');
    } finally {
      this.busy.set(false);
    }
  }
}
