import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PACKING_SLIP_DEFINITION } from './packing-slip.definition';
import { DEFAULT_PAYLOAD } from './packing-slip.logic';

@Component({
  selector: 'fx-feat-packing-slip',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './packing-slip.component.html',
  styleUrl: './packing-slip.component.scss',
})
export class PackingSlipComponent {
  readonly definition = PACKING_SLIP_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
