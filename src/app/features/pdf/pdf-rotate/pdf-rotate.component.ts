import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_ROTATE_DEFINITION } from './pdf-rotate.definition';

@Component({
  selector: 'fx-feat-pdf-rotate',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfRotateComponent {
  readonly definition = PDF_ROTATE_DEFINITION;
}
