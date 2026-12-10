import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_INSPECTOR_DEFINITION } from './pdf-inspector.definition';

@Component({
  selector: 'fx-feat-pdf-inspector',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfInspectorComponent {
  readonly definition = PDF_INSPECTOR_DEFINITION;
}
