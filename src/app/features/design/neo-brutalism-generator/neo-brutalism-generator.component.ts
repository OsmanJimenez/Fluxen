import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { NEO_BRUTALISM_GENERATOR_DEFINITION } from './neo-brutalism-generator.definition';

@Component({
  selector: 'fx-feat-neo-brutalism-generator',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class NeoBrutalismGeneratorComponent {
  readonly definition = NEO_BRUTALISM_GENERATOR_DEFINITION;
}
