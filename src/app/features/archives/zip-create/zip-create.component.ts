import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { ZIP_CREATE_DEFINITION } from './zip-create.definition';

@Component({
  selector: 'fx-feat-zip-create',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ZipCreateComponent {
  readonly definition = ZIP_CREATE_DEFINITION;
}
