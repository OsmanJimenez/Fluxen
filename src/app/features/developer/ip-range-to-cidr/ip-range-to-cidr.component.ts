import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CalculatorWorkspaceComponent } from '../../../workspace/archetypes/calculator-workspace.component';
import { IP_RANGE_TO_CIDR_DEFINITION } from './ip-range-to-cidr.definition';

@Component({
  selector: 'fx-feat-ip-range-to-cidr',
  standalone: true,
  imports: [FeaturePageShellComponent, CalculatorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-calculator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class IpRangeToCidrComponent {
  readonly definition = IP_RANGE_TO_CIDR_DEFINITION;
}
