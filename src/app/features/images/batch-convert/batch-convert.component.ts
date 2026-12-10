import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BATCH_CONVERT_DEFINITION } from './batch-convert.definition';

@Component({
  selector: 'fx-feat-batch-convert',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BatchConvertComponent {
  readonly definition = BATCH_CONVERT_DEFINITION;
}
