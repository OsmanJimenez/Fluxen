import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BILL_GENERATOR_DEFINITION } from './bill-generator.definition';
import { DEFAULT_PAYLOAD } from './bill-generator.logic';

@Component({
  selector: 'fx-feat-bill-generator',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bill-generator.component.html',
  styleUrl: './bill-generator.component.scss',
})
export class BillGeneratorComponent {
  readonly definition = BILL_GENERATOR_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
