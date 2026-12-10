import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { BATCH_ROTATE_DEFINITION } from './batch-rotate.definition';
import { BatchRotationAngle, rotateBatchItem } from './batch-rotate.logic';

@Component({
  selector: 'fx-feat-batch-rotate',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './batch-rotate.component.html',
  styleUrl: './batch-rotate.component.scss',
})
export class BatchRotateComponent {
  readonly definition = BATCH_ROTATE_DEFINITION;

  readonly angle = signal<BatchRotationAngle>(90);
  readonly flipH = signal(false);
  readonly flipV = signal(false);
  readonly format = signal<CanvasOutputFormat>('png');

  readonly processor: BatchImageProcessorFn = (file) =>
    rotateBatchItem(file, {
      angle: this.angle(),
      flipH: this.flipH(),
      flipV: this.flipV(),
      format: this.format(),
    });
}
