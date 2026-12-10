import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CalculatorWorkspaceComponent } from '../../../workspace/archetypes/calculator-workspace.component';
import { FREELANCE_RATE_CALCULATOR_DEFINITION } from './freelance-rate-calculator.definition';

@Component({
  selector: 'fx-feat-freelance-rate-calculator',
  standalone: true,
  imports: [FeaturePageShellComponent, CalculatorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-calculator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class FreelanceRateCalculatorComponent {
  readonly definition = FREELANCE_RATE_CALCULATOR_DEFINITION;
}
