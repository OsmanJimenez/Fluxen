import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GeneratorWorkspaceComponent } from '../../../workspace/archetypes/generator-workspace.component';
import { COLOR_BLINDNESS_SIMULATOR_DEFINITION } from './color-blindness-simulator.definition';

@Component({
  selector: 'fx-feat-color-blindness-simulator',
  standalone: true,
  imports: [FeaturePageShellComponent, GeneratorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-generator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class ColorBlindnessSimulatorComponent {
  readonly definition = COLOR_BLINDNESS_SIMULATOR_DEFINITION;
}
