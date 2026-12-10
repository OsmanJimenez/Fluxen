import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { IMAGE_WATERMARK_DEFINITION } from './image-watermark.definition';
import { WatermarkPlacement, applyWatermarkToFile } from './image-watermark.logic';

@Component({
  selector: 'fx-feat-image-watermark',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-watermark.component.html',
  styleUrl: './image-watermark.component.scss',
})
export class ImageWatermarkComponent {
  readonly definition = IMAGE_WATERMARK_DEFINITION;

  readonly text = signal('© MI MARCA');
  readonly placement = signal<WatermarkPlacement>('tiled');
  readonly fontSizePx = signal(34);
  readonly opacity = signal(0.32);
  readonly color = signal('#ffffff');
  readonly angleDeg = signal(-30);
  readonly format = signal<CanvasOutputFormat>('png');

  readonly processor: BatchImageProcessorFn = (file) =>
    applyWatermarkToFile(file, {
      text: this.text(),
      placement: this.placement(),
      fontSizePx: this.fontSizePx(),
      opacity: this.opacity(),
      color: this.color(),
      angleDeg: this.angleDeg(),
      format: this.format(),
    });
}
