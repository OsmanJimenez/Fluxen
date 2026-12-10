import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { FOLDER_INSPECTOR_DEFINITION } from './folder-inspector.definition';

@Component({
  selector: 'fx-feat-folder-inspector',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class FolderInspectorComponent {
  readonly definition = FOLDER_INSPECTOR_DEFINITION;
}
