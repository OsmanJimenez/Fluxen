import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { DUOTONE_GENERATOR_DEFINITION } from './duotone-generator.definition';
import { applyDuotone } from './duotone-generator.processor';

@Component({
  selector: 'fx-feat-duotone-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './duotone-generator.component.html',
  styleUrl: './duotone-generator.component.scss',
})
export class DuotoneGeneratorComponent {
  readonly definition = DUOTONE_GENERATOR_DEFINITION;
  readonly darkColor = signal('#1e1b4b');
  readonly lightColor = signal('#38bdf8');
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyDuotone(p, w, h, { darkColor: this.darkColor(), lightColor: this.lightColor() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
