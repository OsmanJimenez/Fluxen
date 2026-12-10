import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_RESTRICT_DEFINITION } from './pdf-restrict.definition';

@Component({
  selector: 'fx-feat-pdf-restrict',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfRestrictComponent {
  readonly definition = PDF_RESTRICT_DEFINITION;
}
