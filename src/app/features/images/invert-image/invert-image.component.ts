import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { INVERT_IMAGE_DEFINITION } from './invert-image.definition';
import { applyInvert } from './invert-image.processor';

@Component({
  selector: 'fx-feat-invert-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './invert-image.component.html',
  styleUrl: './invert-image.component.scss',
})
export class InvertImageComponent {
  readonly definition = INVERT_IMAGE_DEFINITION;
  readonly intensity = signal(100);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyInvert(p, w, h, { intensity: this.intensity() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
