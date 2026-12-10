import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { BATCH_IMAGES_DEFINITION } from './batch-images.definition';
import { processBatchImagePipeline } from './batch-images.logic';

@Component({
  selector: 'fx-feat-batch-images',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './batch-images.component.html',
  styleUrl: './batch-images.component.scss',
})
export class BatchImagesComponent {
  readonly definition = BATCH_IMAGES_DEFINITION;

  readonly format = signal<CanvasOutputFormat>('webp');
  readonly qualityPct = signal(82);
  readonly maxWidth = signal<number | null>(1600);
  readonly rotateDeg = signal<0 | 90 | 180 | 270>(0);
  readonly prefix = signal('');

  readonly processor: BatchImageProcessorFn = (file) =>
    processBatchImagePipeline(file, {
      format: this.format(),
      qualityPct: this.qualityPct(),
      maxWidth: this.maxWidth(),
      rotateDeg: this.rotateDeg(),
      prefix: this.prefix(),
    });
}
