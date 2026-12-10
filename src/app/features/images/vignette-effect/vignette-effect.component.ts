import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { VIGNETTE_EFFECT_DEFINITION } from './vignette-effect.definition';
import { applyVignette } from './vignette-effect.processor';

@Component({
  selector: 'fx-feat-vignette-effect',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './vignette-effect.component.html',
  styleUrl: './vignette-effect.component.scss',
})
export class VignetteEffectComponent {
  readonly definition = VIGNETTE_EFFECT_DEFINITION;
  readonly intensity = signal(65);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyVignette(p, w, h, this.intensity());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
