import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { BATCH_CONVERT_DEFINITION } from './batch-convert.definition';
import { convertBatchItem } from './batch-convert.logic';

@Component({
  selector: 'fx-feat-batch-convert',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './batch-convert.component.html',
  styleUrl: './batch-convert.component.scss',
})
export class BatchConvertComponent {
  readonly definition = BATCH_CONVERT_DEFINITION;

  readonly targetFormat = signal<CanvasOutputFormat>('png');
  readonly qualityPct = signal(90);
  readonly jpgBackground = signal('#ffffff');

  readonly processor: BatchImageProcessorFn = (file) =>
    convertBatchItem(file, {
      targetFormat: this.targetFormat(),
      qualityPct: this.qualityPct(),
      jpgBackground: this.jpgBackground(),
    });
}
