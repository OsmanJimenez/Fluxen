import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { AVIF_TO_PNG_DEFINITION } from './avif-to-png.definition';
import { convertAvifToPng } from './avif-to-png.logic';

@Component({
  selector: 'fx-feat-avif-to-png',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './avif-to-png.component.html',
  styleUrl: './avif-to-png.component.scss',
})
export class AvifToPngComponent {
  readonly definition = AVIF_TO_PNG_DEFINITION;
  readonly processor: BatchImageProcessorFn = (file) => convertAvifToPng(file);
}
