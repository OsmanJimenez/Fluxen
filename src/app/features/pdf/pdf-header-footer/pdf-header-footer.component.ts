import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_HEADER_FOOTER_DEFINITION } from './pdf-header-footer.definition';
import { stampHeaderAndFooter } from './pdf-header-footer.logic';

@Component({
  selector: 'fx-feat-pdf-header-footer',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-header-footer.component.html',
  styleUrl: './pdf-header-footer.component.scss',
})
export class PdfHeaderFooterComponent {
  readonly definition = PDF_HEADER_FOOTER_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly headerTpl = signal('{filename} · {date}');
  readonly footerTpl = signal('Página {page} de {pages}');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onStr(t: { set(v: string): void }, e: Event): void { t.set((e.target as HTMLInputElement).value); }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await stampHeaderAndFooter(f, this.headerTpl(), this.footerTpl());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-header-footer.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al aplicar encabezado/pie.');
    } finally {
      this.busy.set(false);
    }
  }
}
