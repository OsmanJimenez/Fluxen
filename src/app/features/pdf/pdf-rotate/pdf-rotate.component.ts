import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_ROTATE_DEFINITION } from './pdf-rotate.definition';
import { rotatePdfPages, RotationStep } from './pdf-rotate.logic';

@Component({
  selector: 'fx-feat-pdf-rotate',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-rotate.component.html',
  styleUrl: './pdf-rotate.component.scss',
})
export class PdfRotateComponent {
  readonly definition = PDF_ROTATE_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly angle = signal<RotationStep>(90);
  readonly pageSpec = signal('');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onSpec(e: Event): void { this.pageSpec.set((e.target as HTMLInputElement).value); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await rotatePdfPages(f, this.angle(), this.pageSpec());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-rot${this.angle()}.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al rotar el PDF.');
    } finally {
      this.busy.set(false);
    }
  }
}
