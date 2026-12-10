import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_REORDER_DEFINITION } from './pdf-reorder.definition';

@Component({
  selector: 'fx-feat-pdf-reorder',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfReorderComponent {
  readonly definition = PDF_REORDER_DEFINITION;
}
