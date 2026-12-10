import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_ANNOTATE_DEFINITION } from './pdf-annotate.definition';

@Component({
  selector: 'fx-feat-pdf-annotate',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfAnnotateComponent {
  readonly definition = PDF_ANNOTATE_DEFINITION;
}
