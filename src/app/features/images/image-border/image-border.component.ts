import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_BORDER_DEFINITION } from './image-border.definition';
import { renderFramedImage } from './image-border.logic';

@Component({
  selector: 'fx-feat-image-border',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-border.component.html',
  styleUrl: './image-border.component.scss',
})
export class ImageBorderComponent implements OnDestroy {
  readonly definition = IMAGE_BORDER_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);

  readonly paddingPx = signal(48);
  readonly borderWidthPx = signal(6);
  readonly borderColor = signal('#ffffff');
  readonly bgColor = signal('#e2e8f0');
  readonly radiusPx = signal(16);
  readonly shadowBlurPx = signal(24);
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
      const blob = await renderFramedImage(file, {
        paddingPx: this.paddingPx(),
        borderWidthPx: this.borderWidthPx(),
        borderColor: this.borderColor(),
        bgColor: this.bgColor(),
        radiusPx: this.radiusPx(),
        shadowBlurPx: this.shadowBlurPx(),
        format: this.format(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(blob));
      this.outputBlob.set(blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al enmarcar la imagen.');
    }
  }

  download(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, `framed.${this.format()}`));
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
