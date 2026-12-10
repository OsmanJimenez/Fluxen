import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXPENSE_REPORT_DEFINITION } from './expense-report.definition';
import { DEFAULT_PAYLOAD } from './expense-report.logic';

@Component({
  selector: 'fx-feat-expense-report',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './expense-report.component.html',
  styleUrl: './expense-report.component.scss',
})
export class ExpenseReportComponent {
  readonly definition = EXPENSE_REPORT_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
