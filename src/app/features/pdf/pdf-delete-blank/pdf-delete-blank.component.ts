import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_DELETE_BLANK_DEFINITION } from './pdf-delete-blank.definition';

@Component({
  selector: 'fx-feat-pdf-delete-blank',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfDeleteBlankComponent {
  readonly definition = PDF_DELETE_BLANK_DEFINITION;
}
