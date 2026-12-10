import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { THRESHOLD_IMAGE_DEFINITION } from './threshold-image.definition';
import { applyThreshold } from './threshold-image.processor';

@Component({
  selector: 'fx-feat-threshold-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './threshold-image.component.html',
  styleUrl: './threshold-image.component.scss',
})
export class ThresholdImageComponent {
  readonly definition = THRESHOLD_IMAGE_DEFINITION;
  readonly threshold = signal(128);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyThreshold(p, w, h, { threshold: this.threshold() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
