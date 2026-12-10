import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { SOLARIZE_IMAGE_DEFINITION } from './solarize-image.definition';
import { applySolarize } from './solarize-image.processor';

@Component({
  selector: 'fx-feat-solarize-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './solarize-image.component.html',
  styleUrl: './solarize-image.component.scss',
})
export class SolarizeImageComponent {
  readonly definition = SOLARIZE_IMAGE_DEFINITION;
  readonly threshold = signal(128);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applySolarize(p, w, h, { threshold: this.threshold() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
