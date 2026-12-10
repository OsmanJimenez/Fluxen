import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { CSV_TO_JSON_DEFINITION } from './csv-to-json.definition';

@Component({
  selector: 'fx-feat-csv-to-json',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class CsvToJsonComponent {
  readonly definition = CSV_TO_JSON_DEFINITION;
}
