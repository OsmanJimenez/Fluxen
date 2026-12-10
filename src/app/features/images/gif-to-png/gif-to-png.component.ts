import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { GIF_TO_PNG_DEFINITION } from './gif-to-png.definition';
import { convertGifToPng } from './gif-to-png.logic';

@Component({
  selector: 'fx-feat-gif-to-png',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gif-to-png.component.html',
  styleUrl: './gif-to-png.component.scss',
})
export class GifToPngComponent {
  readonly definition = GIF_TO_PNG_DEFINITION;
  readonly processor: BatchImageProcessorFn = (file) => convertGifToPng(file);
}
