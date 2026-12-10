import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_FLATTEN_DEFINITION } from './pdf-flatten.definition';

@Component({
  selector: 'fx-feat-pdf-flatten',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfFlattenComponent {
  readonly definition = PDF_FLATTEN_DEFINITION;
}
