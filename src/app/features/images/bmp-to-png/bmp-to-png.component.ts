import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { BMP_TO_PNG_DEFINITION } from './bmp-to-png.definition';
import { convertBmpToPng } from './bmp-to-png.logic';

@Component({
  selector: 'fx-feat-bmp-to-png',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bmp-to-png.component.html',
  styleUrl: './bmp-to-png.component.scss',
})
export class BmpToPngComponent {
  readonly definition = BMP_TO_PNG_DEFINITION;
  readonly processor: BatchImageProcessorFn = (file) => convertBmpToPng(file);
}
