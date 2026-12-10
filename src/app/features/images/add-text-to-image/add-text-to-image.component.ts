import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ADD_TEXT_TO_IMAGE_DEFINITION } from './add-text-to-image.definition';
import { renderTextOverlay } from './add-text-to-image.logic';

@Component({
  selector: 'fx-feat-add-text-to-image',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-text-to-image.component.html',
  styleUrl: './add-text-to-image.component.scss',
})
export class AddTextToImageComponent implements OnDestroy {
  readonly definition = ADD_TEXT_TO_IMAGE_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);

  readonly text = signal('Texto sobre imagen');
  readonly xPercent = signal(50);
  readonly yPercent = signal(50);
  readonly fontSizePx = signal(48);
  readonly fontFamily = signal('system-ui, -apple-system, sans-serif');
  readonly fillColor = signal('#ffffff');
  readonly strokeColor = signal('#0f172a');
  readonly strokeWidthPx = signal(4);
  readonly opacity = signal(1);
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
      const blob = await renderTextOverlay(file, {
        text: this.text(),
        xPercent: this.xPercent(),
        yPercent: this.yPercent(),
        fontSizePx: this.fontSizePx(),
        fontFamily: this.fontFamily(),
        fillColor: this.fillColor(),
        strokeColor: this.strokeColor(),
        strokeWidthPx: this.strokeWidthPx(),
        opacity: this.opacity(),
        format: this.format(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(blob));
      this.outputBlob.set(blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al dibujar el texto.');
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
