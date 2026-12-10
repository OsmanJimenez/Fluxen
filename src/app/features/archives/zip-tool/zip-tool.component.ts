import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { ZIP_TOOL_DEFINITION } from './zip-tool.definition';

@Component({
  selector: 'fx-feat-zip-tool',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ZipToolComponent {
  readonly definition = ZIP_TOOL_DEFINITION;
}
