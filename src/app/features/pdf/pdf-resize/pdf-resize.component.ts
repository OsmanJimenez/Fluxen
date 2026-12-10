import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_RESIZE_DEFINITION } from './pdf-resize.definition';

@Component({
  selector: 'fx-feat-pdf-resize',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfResizeComponent {
  readonly definition = PDF_RESIZE_DEFINITION;
}
