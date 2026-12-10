import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_MERGE_DEFINITION } from './pdf-merge.definition';

@Component({
  selector: 'fx-feat-pdf-merge',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfMergeComponent {
  readonly definition = PDF_MERGE_DEFINITION;
}
