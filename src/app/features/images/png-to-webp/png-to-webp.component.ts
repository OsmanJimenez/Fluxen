import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { PNG_TO_WEBP_DEFINITION } from './png-to-webp.definition';
import { convertPngToWebp } from './png-to-webp.logic';

@Component({
  selector: 'fx-feat-png-to-webp',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './png-to-webp.component.html',
  styleUrl: './png-to-webp.component.scss',
})
export class PngToWebpComponent {
  readonly definition = PNG_TO_WEBP_DEFINITION;
  readonly qualityPct = signal(88);

  readonly processor: BatchImageProcessorFn = (file) =>
    convertPngToWebp(file, this.qualityPct());
}
