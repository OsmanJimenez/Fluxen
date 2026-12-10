import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { CLAMP_GENERATOR_DEFINITION } from './clamp-generator.definition';

@Component({
  selector: 'fx-feat-clamp-generator',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class ClampGeneratorComponent {
  readonly definition = CLAMP_GENERATOR_DEFINITION;
}
