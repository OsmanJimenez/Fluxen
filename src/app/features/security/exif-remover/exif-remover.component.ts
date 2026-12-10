import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageItemResult,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { EXIF_REMOVER_DEFINITION } from './exif-remover.definition';
import { sanitizeExifFromImage } from './exif-remover.logic';

@Component({
  selector: 'fx-feat-exif-remover',
  standalone: true,
  imports: [FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './exif-remover.component.html',
  styleUrl: './exif-remover.component.scss',
})
export class ExifRemoverComponent {
  readonly definition = EXIF_REMOVER_DEFINITION;
  readonly quality = signal(94);

  readonly processor = (file: File): Promise<BatchImageItemResult> =>
    sanitizeExifFromImage(file, this.quality() / 100);

  onQualityChange(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) {
      this.quality.set(Math.min(100, Math.max(60, Math.round(val))));
    }
  }
}
