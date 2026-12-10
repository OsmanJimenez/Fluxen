import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_ADD_DATE_DEFINITION } from './pdf-add-date.definition';

@Component({
  selector: 'fx-feat-pdf-add-date',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfAddDateComponent {
  readonly definition = PDF_ADD_DATE_DEFINITION;
}
