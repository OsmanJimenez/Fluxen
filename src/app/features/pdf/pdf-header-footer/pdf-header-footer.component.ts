import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_HEADER_FOOTER_DEFINITION } from './pdf-header-footer.definition';

@Component({
  selector: 'fx-feat-pdf-header-footer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfHeaderFooterComponent {
  readonly definition = PDF_HEADER_FOOTER_DEFINITION;
}
