import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { BATCH_CROP_DEFINITION } from './batch-crop.definition';
import { BATCH_CROP_RATIOS, cropBatchItem } from './batch-crop.logic';

@Component({
  selector: 'fx-feat-batch-crop',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './batch-crop.component.html',
  styleUrl: './batch-crop.component.scss',
})
export class BatchCropComponent {
  readonly definition = BATCH_CROP_DEFINITION;
  readonly ratios = BATCH_CROP_RATIOS;

  readonly selectedRatio = signal(BATCH_CROP_RATIOS[0]);
  readonly format = signal<CanvasOutputFormat>('webp');

  readonly processor: BatchImageProcessorFn = (file) =>
    cropBatchItem(file, this.selectedRatio().ratio, this.format());
}
