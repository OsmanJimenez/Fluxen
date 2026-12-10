import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_INSPECTOR_DEFINITION } from './pdf-inspector.definition';
import { readPdfMetadata, writePdfMetadata } from './pdf-inspector.logic';

@Component({
  selector: 'fx-feat-pdf-inspector',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-inspector.component.html',
  styleUrl: './pdf-inspector.component.scss',
})
export class PdfInspectorComponent {
  readonly definition = PDF_INSPECTOR_DEFINITION;
  readonly sourceFile = signal<File | null>(null);
  readonly title = signal('');
  readonly author = signal('');
  readonly subject = signal('');
  readonly keywords = signal('');
  readonly creator = signal('');
  readonly producer = signal('');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  async onFile(e: Event): Promise<void> {
    const i = e.target as HTMLInputElement;
    const f = i.files?.[0];
    if (!f) return;
    this.errorMessage.set(null);
    try {
      const m = await readPdfMetadata(f);
      this.sourceFile.set(f);
      this.title.set(m.title);
      this.author.set(m.author);
      this.subject.set(m.subject);
      this.keywords.set(m.keywords);
      this.creator.set(m.creator);
      this.producer.set(m.producer);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudieron leer los metadatos.');
    } finally {
      i.value = '';
    }
  }

  onStr(t: { set(v: string): void }, e: Event): void { t.set((e.target as HTMLInputElement).value); }

  async save(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const blob = await writePdfMetadata(f, {
        title: this.title(),
        author: this.author(),
        subject: this.subject(),
        keywords: this.keywords(),
        creator: this.creator(),
        producer: this.producer(),
      });
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-metadata.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al guardar metadatos.');
    } finally {
      this.busy.set(false);
    }
  }
}
