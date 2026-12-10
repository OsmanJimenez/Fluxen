import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_COMPARE_DEFINITION } from './pdf-compare.definition';
import { compareTwoPdfs, PdfCompareReport } from './pdf-compare.logic';

@Component({
  selector: 'fx-feat-pdf-compare',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-compare.component.html',
  styleUrl: './pdf-compare.component.scss',
})
export class PdfCompareComponent {
  readonly definition = PDF_COMPARE_DEFINITION;
  readonly leftFile = signal<File | null>(null);
  readonly rightFile = signal<File | null>(null);
  readonly report = signal<PdfCompareReport | null>(null);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onLeft(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) this.leftFile.set(i.files[0]); i.value = ''; }
  onRight(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) this.rightFile.set(i.files[0]); i.value = ''; }

  async run(): Promise<void> {
    const a = this.leftFile();
    const b = this.rightFile();
    if (!a || !b) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      this.report.set(await compareTwoPdfs(a, b));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al comparar PDFs.');
    } finally {
      this.busy.set(false);
    }
  }
}
