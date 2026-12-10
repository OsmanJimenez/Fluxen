import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { GRAYSCALE_IMAGE_DEFINITION } from './grayscale-image.definition';
import { applyGrayscale } from './grayscale-image.processor';

@Component({
  selector: 'fx-feat-grayscale-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './grayscale-image.component.html',
  styleUrl: './grayscale-image.component.scss',
})
export class GrayscaleImageComponent {
  readonly definition = GRAYSCALE_IMAGE_DEFINITION;
  readonly intensity = signal(100);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyGrayscale(p, w, h, { intensity: this.intensity() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
