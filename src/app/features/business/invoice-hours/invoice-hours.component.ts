import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { INVOICE_HOURS_DEFINITION } from './invoice-hours.definition';
import { DEFAULT_PAYLOAD } from './invoice-hours.logic';

@Component({
  selector: 'fx-feat-invoice-hours',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './invoice-hours.component.html',
  styleUrl: './invoice-hours.component.scss',
})
export class InvoiceHoursComponent {
  readonly definition = INVOICE_HOURS_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
