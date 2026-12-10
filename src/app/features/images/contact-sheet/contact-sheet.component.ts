import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { CONTACT_SHEET_DEFINITION } from './contact-sheet.definition';

@Component({
  selector: 'fx-feat-contact-sheet',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ContactSheetComponent {
  readonly definition = CONTACT_SHEET_DEFINITION;
}
