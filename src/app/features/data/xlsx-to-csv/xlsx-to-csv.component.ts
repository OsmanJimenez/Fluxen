import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { XLSX_TO_CSV_DEFINITION } from './xlsx-to-csv.definition';

@Component({
  selector: 'fx-feat-xlsx-to-csv',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class XlsxToCsvComponent {
  readonly definition = XLSX_TO_CSV_DEFINITION;
}
