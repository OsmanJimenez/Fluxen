import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { BATCH_COMPRESS_DEFINITION } from './batch-compress.definition';
import { compressBatchItem } from './batch-compress.logic';

@Component({
  selector: 'fx-feat-batch-compress',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './batch-compress.component.html',
  styleUrl: './batch-compress.component.scss',
})
export class BatchCompressComponent {
  readonly definition = BATCH_COMPRESS_DEFINITION;

  readonly format = signal<CanvasOutputFormat>('webp');
  readonly qualityPct = signal(76);
  readonly maxWidth = signal<number | null>(1920);

  readonly processor: BatchImageProcessorFn = (file) =>
    compressBatchItem(file, {
      format: this.format(),
      qualityPct: this.qualityPct(),
      maxWidth: this.maxWidth() ?? undefined,
    });
}
