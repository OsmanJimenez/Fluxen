import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { NOISE_TEXTURE_GENERATOR_DEFINITION } from './noise-texture-generator.definition';

@Component({
  selector: 'fx-feat-noise-texture-generator',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class NoiseTextureGeneratorComponent {
  readonly definition = NOISE_TEXTURE_GENERATOR_DEFINITION;
}
