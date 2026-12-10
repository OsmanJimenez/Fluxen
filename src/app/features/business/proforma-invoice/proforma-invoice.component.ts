import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BusinessDocWorkspaceComponent } from '../../../workspace/archetypes/business-doc-workspace.component';
import { PROFORMA_INVOICE_DEFINITION } from './proforma-invoice.definition';

@Component({
  selector: 'fx-feat-proforma-invoice',
  standalone: true,
  imports: [FeaturePageShellComponent, BusinessDocWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-business-doc-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class ProformaInvoiceComponent {
  readonly definition = PROFORMA_INVOICE_DEFINITION;
}
