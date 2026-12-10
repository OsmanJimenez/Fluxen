import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_COLOR_SPACE_DEFINITION } from './pdf-color-space.definition';

@Component({
  selector: 'fx-feat-pdf-color-space',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfColorSpaceComponent {
  readonly definition = PDF_COLOR_SPACE_DEFINITION;
}
