import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { JSON_TO_CSV_DEFINITION } from './json-to-csv.definition';

@Component({
  selector: 'fx-feat-json-to-csv',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class JsonToCsvComponent {
  readonly definition = JSON_TO_CSV_DEFINITION;
}
