import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PLACEHOLDER_IMAGE_DEFINITION } from './placeholder-image.definition';
import {
  buildPlaceholderSvg,
  generatePlaceholderBlob,
} from './placeholder-image.logic';

@Component({
  selector: 'fx-feat-placeholder-image',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './placeholder-image.component.html',
  styleUrl: './placeholder-image.component.scss',
})
export class PlaceholderImageComponent {
  readonly definition = PLACEHOLDER_IMAGE_DEFINITION;

  readonly width = signal(800);
  readonly height = signal(450);
  readonly bgColor = signal('#e2e8f0');
  readonly textColor = signal('#334155');
  readonly label = signal('');
  readonly format = signal<CanvasOutputFormat | 'svg'>('png');

  readonly previewDataUrl = computed(() => {
    const svg = buildPlaceholderSvg({
      width: this.width(),
      height: this.height(),
      bgColor: this.bgColor(),
      textColor: this.textColor(),
      label: this.label(),
      format: 'svg',
    });
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });

  applyPreset(w: number, h: number): void {
    this.width.set(w);
    this.height.set(h);
  }

  async download(): Promise<void> {
    const blob = await generatePlaceholderBlob({
      width: this.width(),
      height: this.height(),
      bgColor: this.bgColor(),
      textColor: this.textColor(),
      label: this.label(),
      format: this.format(),
    });
    triggerBlobDownload(blob, `placeholder-${this.width()}x${this.height()}.${this.format()}`);
  }
}
