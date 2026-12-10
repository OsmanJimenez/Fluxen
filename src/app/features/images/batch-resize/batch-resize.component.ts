import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BATCH_RESIZE_DEFINITION } from './batch-resize.definition';

@Component({
  selector: 'fx-feat-batch-resize',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BatchResizeComponent {
  readonly definition = BATCH_RESIZE_DEFINITION;
}
