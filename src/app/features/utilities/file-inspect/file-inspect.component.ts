import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { FILE_INSPECT_DEFINITION } from './file-inspect.definition';

@Component({
  selector: 'fx-feat-file-inspect',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class FileInspectComponent {
  readonly definition = FILE_INSPECT_DEFINITION;
}
