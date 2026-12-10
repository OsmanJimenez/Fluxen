import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BusinessDocWorkspaceComponent } from '../../../workspace/archetypes/business-doc-workspace.component';
import { BILL_GENERATOR_DEFINITION } from './bill-generator.definition';

@Component({
  selector: 'fx-feat-bill-generator',
  standalone: true,
  imports: [FeaturePageShellComponent, BusinessDocWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-business-doc-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class BillGeneratorComponent {
  readonly definition = BILL_GENERATOR_DEFINITION;
}
