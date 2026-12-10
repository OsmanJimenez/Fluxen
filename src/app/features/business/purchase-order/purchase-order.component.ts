import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PURCHASE_ORDER_DEFINITION } from './purchase-order.definition';
import { DEFAULT_PAYLOAD } from './purchase-order.logic';

@Component({
  selector: 'fx-feat-purchase-order',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './purchase-order.component.html',
  styleUrl: './purchase-order.component.scss',
})
export class PurchaseOrderComponent {
  readonly definition = PURCHASE_ORDER_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
