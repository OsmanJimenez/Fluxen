import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { QUOTE_GENERATOR_DEFINITION } from './quote-generator.definition';
import { DEFAULT_PAYLOAD } from './quote-generator.logic';

@Component({
  selector: 'fx-feat-quote-generator',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quote-generator.component.html',
  styleUrl: './quote-generator.component.scss',
})
export class QuoteGeneratorComponent {
  readonly definition = QUOTE_GENERATOR_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
