import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BATCH_RENAME_DEFINITION } from './batch-rename.definition';

@Component({
  selector: 'fx-feat-batch-rename',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BatchRenameComponent {
  readonly definition = BATCH_RENAME_DEFINITION;
}
