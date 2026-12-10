import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { IMAGE_TRANSFORM_DEFINITION } from './image-transform.definition';
import { runImageTransformItem } from './image-transform.logic';

@Component({
  selector: 'fx-feat-image-transform',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-transform.component.html',
  styleUrl: './image-transform.component.scss',
})
export class ImageTransformComponent {
  readonly definition = IMAGE_TRANSFORM_DEFINITION;

  readonly rotateDeg = signal<0 | 90 | 180 | 270>(0);
  readonly flipH = signal(false);
  readonly flipV = signal(false);
  readonly cropRatio = signal<number | null>(null);
  readonly format = signal<CanvasOutputFormat>('webp');

  readonly processor: BatchImageProcessorFn = (file) =>
    runImageTransformItem(file, {
      rotateDeg: this.rotateDeg(),
      flipH: this.flipH(),
      flipV: this.flipV(),
      cropRatio: this.cropRatio(),
      format: this.format(),
    });
}
