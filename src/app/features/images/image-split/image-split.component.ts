import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_SPLIT_DEFINITION } from './image-split.definition';
import { splitImageToZip } from './image-split.logic';

@Component({
  selector: 'fx-feat-image-split',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-split.component.html',
  styleUrl: './image-split.component.scss',
})
export class ImageSplitComponent implements OnDestroy {
  readonly definition = IMAGE_SPLIT_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly rows = signal(3);
  readonly cols = signal(3);
  readonly format = signal<CanvasOutputFormat>('png');
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly totalTiles = computed(() => this.rows() * this.cols());
  readonly rowLines = computed(() =>
    Array.from({ length: Math.max(0, this.rows() - 1) }, (_, i) => ((i + 1) / this.rows()) * 100),
  );
  readonly colLines = computed(() =>
    Array.from({ length: Math.max(0, this.cols() - 1) }, (_, i) => ((i + 1) / this.cols()) * 100),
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

  async exportZip(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      const { zipBlob } = await splitImageToZip(file, this.rows(), this.cols(), this.format());
      triggerBlobDownload(zipBlob, `split-${this.rows()}x${this.cols()}.zip`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al dividir la imagen.');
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
