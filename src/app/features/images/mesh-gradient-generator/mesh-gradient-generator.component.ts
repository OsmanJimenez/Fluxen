import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { MESH_GRADIENT_GENERATOR_DEFINITION } from './mesh-gradient-generator.definition';

@Component({
  selector: 'fx-feat-mesh-gradient-generator',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class MeshGradientGeneratorComponent {
  readonly definition = MESH_GRADIENT_GENERATOR_DEFINITION;
}
