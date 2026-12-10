import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { FILE_HASH_DEFINITION } from './file-hash.definition';

@Component({
  selector: 'fx-feat-file-hash',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class FileHashComponent {
  readonly definition = FILE_HASH_DEFINITION;
}
