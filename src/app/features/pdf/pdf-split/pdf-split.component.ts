import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_SPLIT_DEFINITION } from './pdf-split.definition';

@Component({
  selector: 'fx-feat-pdf-split',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfSplitComponent {
  readonly definition = PDF_SPLIT_DEFINITION;
}
