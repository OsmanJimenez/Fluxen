import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { loadPdfLibDoc } from '../../../infrastructure/pdf/pdf-lib-helpers';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_EDITOR_DEFINITION } from './pdf-editor.definition';
import { editPdfDocument } from './pdf-editor.logic';

@Component({
  selector: 'fx-feat-pdf-editor',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-editor.component.html',
  styleUrl: './pdf-editor.component.scss',
})
export class PdfEditorComponent {
  readonly definition = PDF_EDITOR_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly pageCount = signal(0);
  readonly title = signal('');
  readonly author = signal('');
  readonly stampText = signal('');
  readonly stampPage = signal(1);
  readonly stampX = signal(48);
  readonly stampY = signal(760);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      const doc = await loadPdfLibDoc(f);
      this.sourceFile.set(f);
      this.pageCount.set(doc.getPageCount());
      this.title.set(doc.getTitle() ?? '');
      this.author.set(doc.getAuthor() ?? '');
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo abrir el PDF.');
    } finally {
      i.value = '';
    }
  }

  onStr(t: { set(v: string): void }, e: Event): void { t.set((e.target as HTMLInputElement).value); }
  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }

  async save(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { blob } = await editPdfDocument(f, {
        title: this.title(),
        author: this.author(),
        stampText: this.stampText(),
        stampPage: this.stampPage(),
        stampX: this.stampX(),
        stampY: this.stampY(),
      });
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-edited.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al guardar cambios.');
    } finally {
      this.busy.set(false);
    }
  }
}
