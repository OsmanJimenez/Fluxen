import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { BATCH_RESIZE_DEFINITION } from './batch-resize.definition';
import { BatchResizeMode, resizeBatchItem } from './batch-resize.logic';

@Component({
  selector: 'fx-feat-batch-resize',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './batch-resize.component.html',
  styleUrl: './batch-resize.component.scss',
})
export class BatchResizeComponent {
  readonly definition = BATCH_RESIZE_DEFINITION;

  readonly mode = signal<BatchResizeMode>('fit-width');
  readonly width = signal(1280);
  readonly height = signal(720);
  readonly percent = signal(50);
  readonly format = signal<CanvasOutputFormat>('webp');

  readonly processor: BatchImageProcessorFn = (file) =>
    resizeBatchItem(file, {
      mode: this.mode(),
      width: this.width(),
      height: this.height(),
      percent: this.percent(),
      format: this.format(),
    });
}
