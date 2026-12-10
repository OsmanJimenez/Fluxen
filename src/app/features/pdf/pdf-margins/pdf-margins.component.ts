import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_MARGINS_DEFINITION } from './pdf-margins.definition';
import { addPdfMargins } from './pdf-margins.logic';

@Component({
  selector: 'fx-feat-pdf-margins',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-margins.component.html',
  styleUrl: './pdf-margins.component.scss',
})
export class PdfMarginsComponent {
  readonly definition = PDF_MARGINS_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly top = signal(36);
  readonly right = signal(36);
  readonly bottom = signal(36);
  readonly left = signal(72);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(Math.max(0, v)); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await addPdfMargins(f, {
        top: this.top(),
        right: this.right(),
        bottom: this.bottom(),
        left: this.left(),
      });
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-margins.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al añadir márgenes.');
    } finally {
      this.busy.set(false);
    }
  }
}
