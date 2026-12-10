import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BusinessDocWorkspaceComponent } from '../../../workspace/archetypes/business-doc-workspace.component';
import { QUOTE_GENERATOR_DEFINITION } from './quote-generator.definition';

@Component({
  selector: 'fx-feat-quote-generator',
  standalone: true,
  imports: [FeaturePageShellComponent, BusinessDocWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-business-doc-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class QuoteGeneratorComponent {
  readonly definition = QUOTE_GENERATOR_DEFINITION;
}
