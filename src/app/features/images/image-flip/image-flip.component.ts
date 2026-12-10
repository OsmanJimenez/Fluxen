import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_FLIP_DEFINITION } from './image-flip.definition';
import { flipImageFile } from './image-flip.logic';

@Component({
  selector: 'fx-feat-image-flip',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-flip.component.html',
  styleUrl: './image-flip.component.scss',
})
export class ImageFlipComponent implements OnDestroy {
  readonly definition = IMAGE_FLIP_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly flipH = signal(true);
  readonly flipV = signal(false);
  readonly format = signal<CanvasOutputFormat>('png');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly cssTransform = computed(
    () => `scale(${this.flipH() ? -1 : 1}, ${this.flipV() ? -1 : 1})`,
  );

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeUrl();
    this.sourceFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
    this.errorMessage.set(null);
    input.value = '';
  }

  async exportFlipped(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const blob = await flipImageFile(
        file,
        { horizontal: this.flipH(), vertical: this.flipV() },
        this.format(),
      );
      triggerBlobDownload(blob, replaceExtension(file.name, this.format()));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al voltear la imagen.');
    } finally {
      this.busy.set(false);
    }
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
    this.errorMessage.set(null);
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
