import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MEME_GENERATOR_DEFINITION } from './meme-generator.definition';
import { renderMemeImage } from './meme-generator.logic';

@Component({
  selector: 'fx-feat-meme-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './meme-generator.component.html',
  styleUrl: './meme-generator.component.scss',
})
export class MemeGeneratorComponent implements OnDestroy {
  readonly definition = MEME_GENERATOR_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);

  readonly topText = signal('CUANDO EL BUILD PASA');
  readonly bottomText = signal('EN EL PRIMER INTENTO');
  readonly uppercase = signal(true);
  readonly fontSizeScale = signal(1);
  readonly strokeWidthPx = signal(6);
  readonly format = signal<CanvasOutputFormat>('jpg');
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
      const blob = await renderMemeImage(file, {
        topText: this.topText(),
        bottomText: this.bottomText(),
        uppercase: this.uppercase(),
        fontSizeScale: this.fontSizeScale(),
        strokeWidthPx: this.strokeWidthPx(),
        format: this.format(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(blob));
      this.outputBlob.set(blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar el meme.');
    }
  }

  download(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, `meme.${this.format()}`));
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
