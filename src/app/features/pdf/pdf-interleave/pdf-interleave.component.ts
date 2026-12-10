import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_INTERLEAVE_DEFINITION } from './pdf-interleave.definition';

@Component({
  selector: 'fx-feat-pdf-interleave',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfInterleaveComponent {
  readonly definition = PDF_INTERLEAVE_DEFINITION;
}
