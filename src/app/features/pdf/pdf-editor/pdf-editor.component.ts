import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_EDITOR_DEFINITION } from './pdf-editor.definition';

@Component({
  selector: 'fx-feat-pdf-editor',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfEditorComponent {
  readonly definition = PDF_EDITOR_DEFINITION;
}
