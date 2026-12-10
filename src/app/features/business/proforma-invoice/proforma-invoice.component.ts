import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PROFORMA_INVOICE_DEFINITION } from './proforma-invoice.definition';
import { DEFAULT_PAYLOAD } from './proforma-invoice.logic';

@Component({
  selector: 'fx-feat-proforma-invoice',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './proforma-invoice.component.html',
  styleUrl: './proforma-invoice.component.scss',
})
export class ProformaInvoiceComponent {
  readonly definition = PROFORMA_INVOICE_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
