import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_COMPARE_DEFINITION } from './pdf-compare.definition';

@Component({
  selector: 'fx-feat-pdf-compare',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfCompareComponent {
  readonly definition = PDF_COMPARE_DEFINITION;
}
