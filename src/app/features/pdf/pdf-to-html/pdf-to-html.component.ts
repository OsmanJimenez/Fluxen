import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_TO_HTML_DEFINITION } from './pdf-to-html.definition';

@Component({
  selector: 'fx-feat-pdf-to-html',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfToHtmlComponent {
  readonly definition = PDF_TO_HTML_DEFINITION;
}
