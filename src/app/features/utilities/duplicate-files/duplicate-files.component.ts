import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { DUPLICATE_FILES_DEFINITION } from './duplicate-files.definition';

@Component({
  selector: 'fx-feat-duplicate-files',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class DuplicateFilesComponent {
  readonly definition = DUPLICATE_FILES_DEFINITION;
}
