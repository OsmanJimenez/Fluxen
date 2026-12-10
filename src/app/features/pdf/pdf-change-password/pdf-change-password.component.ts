import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_CHANGE_PASSWORD_DEFINITION } from './pdf-change-password.definition';

@Component({
  selector: 'fx-feat-pdf-change-password',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfChangePasswordComponent {
  readonly definition = PDF_CHANGE_PASSWORD_DEFINITION;
}
