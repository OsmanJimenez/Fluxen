import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_FONTS_DEFINITION } from './pdf-fonts.definition';
import { PdfFontEntry, scanPdfFontsFromBytes } from './pdf-fonts.logic';

@Component({
  selector: 'fx-feat-pdf-fonts',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-fonts.component.html',
  styleUrl: './pdf-fonts.component.scss',
})
export class PdfFontsComponent {
  readonly definition = PDF_FONTS_DEFINITION;
  readonly fonts = signal<PdfFontEntry[]>([]);
  readonly inspected = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      this.fonts.set(scanPdfFontsFromBytes(new Uint8Array(await f.arrayBuffer())));
      this.inspected.set(true);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al analizar fuentes.');
    } finally {
      i.value = '';
    }
  }
}
