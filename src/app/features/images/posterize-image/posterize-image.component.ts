import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { POSTERIZE_IMAGE_DEFINITION } from './posterize-image.definition';
import { applyPosterize } from './posterize-image.processor';

@Component({
  selector: 'fx-feat-posterize-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './posterize-image.component.html',
  styleUrl: './posterize-image.component.scss',
})
export class PosterizeImageComponent {
  readonly definition = POSTERIZE_IMAGE_DEFINITION;
  readonly levels = signal(4);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyPosterize(p, w, h, { levels: this.levels() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
