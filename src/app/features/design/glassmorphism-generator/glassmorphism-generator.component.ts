import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { GLASSMORPHISM_GENERATOR_DEFINITION } from './glassmorphism-generator.definition';

@Component({
  selector: 'fx-feat-glassmorphism-generator',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class GlassmorphismGeneratorComponent {
  readonly definition = GLASSMORPHISM_GENERATOR_DEFINITION;
}
