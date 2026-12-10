import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CalculatorWorkspaceComponent } from '../../../workspace/archetypes/calculator-workspace.component';
import { ISO_8601_FORMATTER_DEFINITION } from './iso-8601-formatter.definition';

@Component({
  selector: 'fx-feat-iso-8601-formatter',
  standalone: true,
  imports: [FeaturePageShellComponent, CalculatorWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-calculator-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class Iso8601FormatterComponent {
  readonly definition = ISO_8601_FORMATTER_DEFINITION;
}
