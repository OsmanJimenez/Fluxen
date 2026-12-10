import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { GAMMA_CORRECTION_DEFINITION } from './gamma-correction.definition';
import { applyGamma } from './gamma-correction.processor';

@Component({
  selector: 'fx-feat-gamma-correction',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gamma-correction.component.html',
  styleUrl: './gamma-correction.component.scss',
})
export class GammaCorrectionComponent {
  readonly definition = GAMMA_CORRECTION_DEFINITION;
  readonly gamma = signal(1.4);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyGamma(p, w, h, { gamma: this.gamma() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
