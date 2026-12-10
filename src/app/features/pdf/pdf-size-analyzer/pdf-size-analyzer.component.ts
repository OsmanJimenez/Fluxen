import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_SIZE_ANALYZER_DEFINITION } from './pdf-size-analyzer.definition';

@Component({
  selector: 'fx-feat-pdf-size-analyzer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfSizeAnalyzerComponent {
  readonly definition = PDF_SIZE_ANALYZER_DEFINITION;
}
