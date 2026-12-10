import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_ANNOTATE_DEFINITION } from './pdf-annotate.definition';
import { applyPdfAnnotations, PdfAnnotationItem } from './pdf-annotate.logic';

@Component({
  selector: 'fx-feat-pdf-annotate',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-annotate.component.html',
  styleUrl: './pdf-annotate.component.scss',
})
export class PdfAnnotateComponent {
  readonly definition = PDF_ANNOTATE_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly items = signal<PdfAnnotationItem[]>([
    { pageNumber: 1, kind: 'comment', text: 'Revisar esta cláusula', x: 60, y: 700, width: 180, height: 28 },
  ]);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }

  addItem(kind: 'highlight' | 'comment'): void {
    this.items.update((prev) => [
      ...prev,
      { pageNumber: 1, kind, text: kind === 'comment' ? 'Comentario' : '', x: 60, y: 640, width: 180, height: 24 },
    ]);
  }

  removeItem(idx: number): void { this.items.update((prev) => prev.filter((_, i) => i !== idx)); }

  updateText(idx: number, e: Event): void {
    const val = (e.target as HTMLInputElement).value;
    this.items.update((prev) => prev.map((it, i) => (i === idx ? { ...it, text: val } : it)));
  }

  updateNum(idx: number, key: 'pageNumber' | 'x' | 'y' | 'width' | 'height', e: Event): void {
    const val = Number((e.target as HTMLInputElement).value);
    if (!Number.isFinite(val)) return;
    this.items.update((prev) => prev.map((it, i) => (i === idx ? { ...it, [key]: val } : it)));
  }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await applyPdfAnnotations(f, this.items());
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-annotated.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al anotar el PDF.');
    } finally {
      this.busy.set(false);
    }
  }
}
