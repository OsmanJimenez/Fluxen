import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { IMAGE_PIXELATE_DEFINITION } from './image-pixelate.definition';
import { applyPixelate } from './image-pixelate.processor';

@Component({
  selector: 'fx-feat-image-pixelate',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-pixelate.component.html',
  styleUrl: './image-pixelate.component.scss',
})
export class ImagePixelateComponent {
  readonly definition = IMAGE_PIXELATE_DEFINITION;
  readonly blockSize = signal(12);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyPixelate(p, w, h, this.blockSize());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
