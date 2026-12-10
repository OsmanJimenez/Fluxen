import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { EXCEL_TO_PDF_DEFINITION } from './excel-to-pdf.definition';

@Component({
  selector: 'fx-feat-excel-to-pdf',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ExcelToPdfComponent {
  readonly definition = EXCEL_TO_PDF_DEFINITION;
}
