import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BusinessDocWorkspaceComponent } from '../../../workspace/archetypes/business-doc-workspace.component';
import { EXPENSE_REPORT_DEFINITION } from './expense-report.definition';

@Component({
  selector: 'fx-feat-expense-report',
  standalone: true,
  imports: [FeaturePageShellComponent, BusinessDocWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-business-doc-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class ExpenseReportComponent {
  readonly definition = EXPENSE_REPORT_DEFINITION;
}
