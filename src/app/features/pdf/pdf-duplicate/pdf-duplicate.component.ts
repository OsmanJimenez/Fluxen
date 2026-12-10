import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_DUPLICATE_DEFINITION } from './pdf-duplicate.definition';

@Component({
  selector: 'fx-feat-pdf-duplicate',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfDuplicateComponent {
  readonly definition = PDF_DUPLICATE_DEFINITION;
}
