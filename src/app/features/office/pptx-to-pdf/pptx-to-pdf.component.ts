import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PPTX_TO_PDF_DEFINITION } from './pptx-to-pdf.definition';

@Component({
  selector: 'fx-feat-pptx-to-pdf',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PptxToPdfComponent {
  readonly definition = PPTX_TO_PDF_DEFINITION;
}
