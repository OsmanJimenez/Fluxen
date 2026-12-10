import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_TO_TEXT_DEFINITION } from './pdf-to-text.definition';

@Component({
  selector: 'fx-feat-pdf-to-text',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfToTextComponent {
  readonly definition = PDF_TO_TEXT_DEFINITION;
}
