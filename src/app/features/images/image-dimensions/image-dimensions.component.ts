import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_DIMENSIONS_DEFINITION } from './image-dimensions.definition';
import {
  ImageDimensionsReport,
  inspectImageDimensions,
} from './image-dimensions.logic';

@Component({
  selector: 'fx-feat-image-dimensions',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-dimensions.component.html',
  styleUrl: './image-dimensions.component.scss',
})
export class ImageDimensionsComponent implements OnDestroy {
  readonly definition = IMAGE_DIMENSIONS_DEFINITION;

  readonly report = signal<ImageDimensionsReport | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  readonly jsonSummary = computed(() =>
    this.report() ? JSON.stringify(this.report(), null, 2) : '',
  );

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      const rep = await inspectImageDimensions(file);
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(file));
      this.report.set(rep);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudo leer la imagen.');
    } finally {
      input.value = '';
    }
  }

  formatKb(bytes: number): string {
    return bytes >= 1024 * 1024
      ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
      : bytes >= 1024
        ? `${(bytes / 1024).toFixed(1)} KB`
        : `${bytes} B`;
  }

  clear(): void {
    this.revokeUrl();
    this.report.set(null);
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
