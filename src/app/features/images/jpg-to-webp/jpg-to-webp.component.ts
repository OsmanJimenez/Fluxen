import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { JPG_TO_WEBP_DEFINITION } from './jpg-to-webp.definition';
import { convertJpgToWebp } from './jpg-to-webp.logic';

@Component({
  selector: 'fx-feat-jpg-to-webp',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './jpg-to-webp.component.html',
  styleUrl: './jpg-to-webp.component.scss',
})
export class JpgToWebpComponent {
  readonly definition = JPG_TO_WEBP_DEFINITION;
  readonly qualityPct = signal(82);

  readonly processor: BatchImageProcessorFn = (file) =>
    convertJpgToWebp(file, this.qualityPct());
}
