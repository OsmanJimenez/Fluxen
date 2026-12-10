import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_STUDIO_DEFINITION } from './pdf-studio.definition';
import { runPdfStudioPipeline } from './pdf-studio.logic';

@Component({
  selector: 'fx-feat-pdf-studio',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-studio.component.html',
  styleUrl: './pdf-studio.component.scss',
})
export class PdfStudioComponent {
  readonly definition = PDF_STUDIO_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly rotateDegrees = signal<0 | 90 | 180 | 270>(0);
  readonly watermarkText = signal('');
  readonly addPageNumbers = signal(true);
  readonly stripMetadata = signal(false);
  readonly appliedSteps = signal<readonly string[]>([]);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onRot(e: Event): void { this.rotateDegrees.set(Number((e.target as HTMLSelectElement).value) as 0 | 90 | 180 | 270); }
  onWm(e: Event): void { this.watermarkText.set((e.target as HTMLInputElement).value); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const res = await runPdfStudioPipeline(f, {
        rotateDegrees: this.rotateDegrees(),
        watermarkText: this.watermarkText(),
        addPageNumbers: this.addPageNumbers(),
        stripMetadata: this.stripMetadata(),
      });
      this.appliedSteps.set(res.appliedSteps);
      triggerBlobDownload(res.blob, `${f.name.replace(/\.pdf$/i, '')}-studio.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error en PDF Studio.');
    } finally {
      this.busy.set(false);
    }
  }
}
