import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_TO_ASCII_DEFINITION } from './image-to-ascii.definition';
import { AsciiCharset, convertImageFileToAscii } from './image-to-ascii.logic';

@Component({
  selector: 'fx-feat-image-to-ascii',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-to-ascii.component.html',
  styleUrl: './image-to-ascii.component.scss',
})
export class ImageToAsciiComponent {
  readonly definition = IMAGE_TO_ASCII_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly columns = signal(88);
  readonly charset = signal<AsciiCharset>('standard');
  readonly invert = signal(false);
  readonly asciiArt = signal('');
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
      this.asciiArt.set(
        await convertImageFileToAscii(file, this.columns(), this.charset(), this.invert()),
      );
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar ASCII Art.');
    }
  }

  downloadTxt(): void {
    const file = this.sourceFile();
    if (!file || !this.asciiArt()) return;
    triggerBlobDownload(
      new Blob([this.asciiArt()], { type: 'text/plain;charset=utf-8' }),
      replaceExtension(file.name, 'ascii.txt'),
    );
  }

  clear(): void {
    this.sourceFile.set(null);
    this.asciiArt.set('');
  }
}
