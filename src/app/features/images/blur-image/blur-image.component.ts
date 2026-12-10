import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { BLUR_IMAGE_DEFINITION } from './blur-image.definition';
import { applyBlurImage } from './blur-image.processor';

@Component({
  selector: 'fx-feat-blur-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './blur-image.component.html',
  styleUrl: './blur-image.component.scss',
})
export class BlurImageComponent {
  readonly definition = BLUR_IMAGE_DEFINITION;
  readonly radius = signal(4);
  readonly passes = signal(2);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (pixels, width, height) =>
    applyBlurImage(pixels, width, height, { radius: this.radius(), passes: this.passes() });

  setRadius(value: number): void {
    this.radius.set(value);
    this.revision.update((v) => v + 1);
  }

  setPasses(value: number): void {
    this.passes.set(value);
    this.revision.update((v) => v + 1);
  }
}
