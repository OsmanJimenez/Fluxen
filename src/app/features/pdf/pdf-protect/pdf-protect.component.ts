import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_PROTECT_DEFINITION } from './pdf-protect.definition';

@Component({
  selector: 'fx-feat-pdf-protect',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfProtectComponent {
  readonly definition = PDF_PROTECT_DEFINITION;
}
