import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BATCH_COMPRESS_DEFINITION } from './batch-compress.definition';

@Component({
  selector: 'fx-feat-batch-compress',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BatchCompressComponent {
  readonly definition = BATCH_COMPRESS_DEFINITION;
}
