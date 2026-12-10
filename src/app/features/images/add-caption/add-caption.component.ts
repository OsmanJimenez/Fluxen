import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ADD_CAPTION_DEFINITION } from './add-caption.definition';
import { renderCaptionedImage } from './add-caption.logic';

@Component({
  selector: 'fx-feat-add-caption',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-caption.component.html',
  styleUrl: './add-caption.component.scss',
})
export class AddCaptionComponent implements OnDestroy {
  readonly definition = ADD_CAPTION_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);

  readonly text = signal('Pie de foto descriptivo');
  readonly position = signal<'top' | 'bottom'>('bottom');
  readonly barHeightPx = signal(72);
  readonly fontSizePx = signal(26);
  readonly bgColor = signal('#0f172a');
  readonly textColor = signal('#ffffff');
  readonly align = signal<'left' | 'center' | 'right'>('center');
  readonly format = signal<CanvasOutputFormat>('png');
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.sourceFile.set(file);
    input.value = '';
    await this.render();
  }

  async render(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.errorMessage.set(null);
    try {
      const blob = await renderCaptionedImage(file, {
        text: this.text(),
        position: this.position(),
        barHeightPx: this.barHeightPx(),
        fontSizePx: this.fontSizePx(),
        bgColor: this.bgColor(),
        textColor: this.textColor(),
        align: this.align(),
        format: this.format(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(blob));
      this.outputBlob.set(blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar el pie de foto.');
    }
  }

  download(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, this.format()));
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
    this.outputBlob.set(null);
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
