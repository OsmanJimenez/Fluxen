import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_EXTRACT_DEFINITION } from './pdf-extract.definition';

@Component({
  selector: 'fx-feat-pdf-extract',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfExtractComponent {
  readonly definition = PDF_EXTRACT_DEFINITION;
}
