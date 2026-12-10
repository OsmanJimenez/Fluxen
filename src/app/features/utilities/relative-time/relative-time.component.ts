import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CalculatorWorkspaceComponent } from '../../../workspace/archetypes/calculator-workspace.component';
import { RELATIVE_TIME_DEFINITION } from './relative-time.definition';

@Component({
  selector: 'fx-feat-relative-time',
  standalone: true,
  imports: [FeaturePageShellComponent, CalculatorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-calculator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class RelativeTimeComponent {
  readonly definition = RELATIVE_TIME_DEFINITION;
}
