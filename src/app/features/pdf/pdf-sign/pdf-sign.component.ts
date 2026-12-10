import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_SIGN_DEFINITION } from './pdf-sign.definition';

@Component({
  selector: 'fx-feat-pdf-sign',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfSignComponent {
  readonly definition = PDF_SIGN_DEFINITION;
}
