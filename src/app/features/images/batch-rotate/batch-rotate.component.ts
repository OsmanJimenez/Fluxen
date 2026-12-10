import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BATCH_ROTATE_DEFINITION } from './batch-rotate.definition';

@Component({
  selector: 'fx-feat-batch-rotate',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BatchRotateComponent {
  readonly definition = BATCH_ROTATE_DEFINITION;
}
