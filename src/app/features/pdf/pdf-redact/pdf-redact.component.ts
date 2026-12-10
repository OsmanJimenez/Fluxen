import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_REDACT_DEFINITION } from './pdf-redact.definition';

@Component({
  selector: 'fx-feat-pdf-redact',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfRedactComponent {
  readonly definition = PDF_REDACT_DEFINITION;
}
