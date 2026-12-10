import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_EXTRACT_ODD_EVEN_DEFINITION } from './pdf-extract-odd-even.definition';

@Component({
  selector: 'fx-feat-pdf-extract-odd-even',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfExtractOddEvenComponent {
  readonly definition = PDF_EXTRACT_ODD_EVEN_DEFINITION;
}
