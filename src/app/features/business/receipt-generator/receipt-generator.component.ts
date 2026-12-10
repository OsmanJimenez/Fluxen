import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RECEIPT_GENERATOR_DEFINITION } from './receipt-generator.definition';
import { DEFAULT_PAYLOAD } from './receipt-generator.logic';

@Component({
  selector: 'fx-feat-receipt-generator',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './receipt-generator.component.html',
  styleUrl: './receipt-generator.component.scss',
})
export class ReceiptGeneratorComponent {
  readonly definition = RECEIPT_GENERATOR_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
