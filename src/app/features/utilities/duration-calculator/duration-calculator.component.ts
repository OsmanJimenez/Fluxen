import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CalculatorWorkspaceComponent } from '../../../workspace/archetypes/calculator-workspace.component';
import { DURATION_CALCULATOR_DEFINITION } from './duration-calculator.definition';

@Component({
  selector: 'fx-feat-duration-calculator',
  standalone: true,
  imports: [FeaturePageShellComponent, CalculatorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-calculator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class DurationCalculatorComponent {
  readonly definition = DURATION_CALCULATOR_DEFINITION;
}
