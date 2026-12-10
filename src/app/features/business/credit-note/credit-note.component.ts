import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BusinessDocWorkspaceComponent } from '../../../workspace/archetypes/business-doc-workspace.component';
import { CREDIT_NOTE_DEFINITION } from './credit-note.definition';

@Component({
  selector: 'fx-feat-credit-note',
  standalone: true,
  imports: [FeaturePageShellComponent, BusinessDocWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-business-doc-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class CreditNoteComponent {
  readonly definition = CREDIT_NOTE_DEFINITION;
}
