import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CalculatorWorkspaceComponent } from '../../../workspace/archetypes/calculator-workspace.component';
import { CTR_CALCULATOR_DEFINITION } from './ctr-calculator.definition';

@Component({
  selector: 'fx-feat-ctr-calculator',
  standalone: true,
  imports: [FeaturePageShellComponent, CalculatorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-calculator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class CtrCalculatorComponent {
  readonly definition = CTR_CALCULATOR_DEFINITION;
}
