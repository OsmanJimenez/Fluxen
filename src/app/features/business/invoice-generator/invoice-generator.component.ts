import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { INVOICE_GENERATOR_DEFINITION } from './invoice-generator.definition';
import { DEFAULT_PAYLOAD } from './invoice-generator.logic';

@Component({
  selector: 'fx-feat-invoice-generator',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './invoice-generator.component.html',
  styleUrl: './invoice-generator.component.scss',
})
export class InvoiceGeneratorComponent {
  readonly definition = INVOICE_GENERATOR_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
