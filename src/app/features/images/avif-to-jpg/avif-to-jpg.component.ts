import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { AVIF_TO_JPG_DEFINITION } from './avif-to-jpg.definition';
import { convertAvifToJpg, normalizeJpgQuality } from './avif-to-jpg.logic';

@Component({
  selector: 'fx-feat-avif-to-jpg',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './avif-to-jpg.component.html',
  styleUrl: './avif-to-jpg.component.scss',
})
export class AvifToJpgComponent {
  readonly definition = AVIF_TO_JPG_DEFINITION;

  readonly qualityPct = signal(90);
  readonly background = signal('#ffffff');

  readonly processor: BatchImageProcessorFn = (file) =>
    convertAvifToJpg(file, {
      quality: normalizeJpgQuality(this.qualityPct()),
      background: this.background(),
    });
}
