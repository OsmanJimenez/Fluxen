import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { IMAGE_CONVERT_DEFINITION } from './image-convert.definition';
import { convertImageFile } from './image-convert.logic';

@Component({
  selector: 'fx-feat-image-convert',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-convert.component.html',
  styleUrl: './image-convert.component.scss',
})
export class ImageConvertComponent {
  readonly definition = IMAGE_CONVERT_DEFINITION;

  readonly format = signal<CanvasOutputFormat>('webp');
  readonly qualityPct = signal(88);
  readonly background = signal('#ffffff');
  readonly maxWidth = signal<number | null>(null);

  readonly processor: BatchImageProcessorFn = (file) =>
    convertImageFile(file, {
      format: this.format(),
      quality: this.qualityPct() / 100,
      background: this.background(),
      maxWidth: this.maxWidth() ?? undefined,
    });
}
