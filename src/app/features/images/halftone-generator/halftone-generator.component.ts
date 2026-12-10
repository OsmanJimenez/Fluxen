import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { HALFTONE_GENERATOR_DEFINITION } from './halftone-generator.definition';
import { applyHalftone } from './halftone-generator.processor';

@Component({
  selector: 'fx-feat-halftone-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './halftone-generator.component.html',
  styleUrl: './halftone-generator.component.scss',
})
export class HalftoneGeneratorComponent {
  readonly definition = HALFTONE_GENERATOR_DEFINITION;
  
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyHalftone(p, w, h);

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
