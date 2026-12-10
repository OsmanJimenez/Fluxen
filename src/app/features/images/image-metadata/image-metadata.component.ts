import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_METADATA_DEFINITION } from './image-metadata.definition';
import {
  ImageMetadataReport,
  inspectImageMetadataBytes,
} from './image-metadata.logic';

@Component({
  selector: 'fx-feat-image-metadata',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-metadata.component.html',
  styleUrl: './image-metadata.component.scss',
})
export class ImageMetadataComponent {
  readonly definition = IMAGE_METADATA_DEFINITION;

  readonly report = signal<ImageMetadataReport | null>(null);
  readonly errorMessage = signal<string | null>(null);

  readonly jsonReport = computed(() =>
    this.report() ? JSON.stringify(this.report(), null, 2) : '',
  );

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.errorMessage.set(null);
    try {
      const buf = await file.arrayBuffer();
      this.report.set(inspectImageMetadataBytes(buf, file.name));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al inspeccionar metadatos.');
    } finally {
      input.value = '';
    }
  }

  clear(): void {
    this.report.set(null);
    this.errorMessage.set(null);
  }
}
