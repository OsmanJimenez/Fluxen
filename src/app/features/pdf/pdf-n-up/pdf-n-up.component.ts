import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_N_UP_DEFINITION } from './pdf-n-up.definition';

@Component({
  selector: 'fx-feat-pdf-n-up',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfNUpComponent {
  readonly definition = PDF_N_UP_DEFINITION;
}
