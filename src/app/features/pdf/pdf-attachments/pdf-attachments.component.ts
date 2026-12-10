import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_ATTACHMENTS_DEFINITION } from './pdf-attachments.definition';

@Component({
  selector: 'fx-feat-pdf-attachments',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfAttachmentsComponent {
  readonly definition = PDF_ATTACHMENTS_DEFINITION;
}
