import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CONTACT_SHEET_DEFINITION } from './contact-sheet.definition';
import { renderContactSheet } from './contact-sheet.logic';

@Component({
  selector: 'fx-feat-contact-sheet',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-sheet.component.html',
  styleUrl: './contact-sheet.component.scss',
})
export class ContactSheetComponent implements OnDestroy {
  readonly definition = CONTACT_SHEET_DEFINITION;

  readonly files = signal<File[]>([]);
  readonly columns = signal(4);
  readonly cellSizePx = signal(240);
  readonly gapPx = signal(16);
  readonly showFilenames = signal(true);
  readonly bgColor = signal('#0f172a');
  readonly textColor = signal('#f8fafc');
  readonly format = signal<CanvasOutputFormat>('jpg');

  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);
  readonly outDims = signal<{ width: number; height: number } | null>(null);
  readonly errorMessage = signal<string | null>(null);

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const added = Array.from(input.files ?? []);
    if (added.length > 0) this.files.set([...this.files(), ...added]);
    input.value = '';
  }

  async generate(): Promise<void> {
    this.errorMessage.set(null);
    try {
      const res = await renderContactSheet(this.files(), {
        columns: this.columns(),
        cellSizePx: this.cellSizePx(),
        gapPx: this.gapPx(),
        showFilenames: this.showFilenames(),
        bgColor: this.bgColor(),
        textColor: this.textColor(),
        format: this.format(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(res.blob));
      this.outputBlob.set(res.blob);
      this.outDims.set({ width: res.width, height: res.height });
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar la hoja de contactos.');
    }
  }

  download(): void {
    const blob = this.outputBlob();
    if (!blob) return;
    triggerBlobDownload(blob, `contact-sheet.${this.format()}`);
  }

  clear(): void {
    this.revokeUrl();
    this.files.set([]);
    this.outputBlob.set(null);
    this.outDims.set(null);
  }

  ngOnDestroy(): void {
    this.revokeUrl();
  }

  private revokeUrl(): void {
    if (this.previewUrl()) {
      URL.revokeObjectURL(this.previewUrl()!);
      this.previewUrl.set(null);
    }
  }
}
