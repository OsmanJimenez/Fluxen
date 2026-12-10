import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { DECRYPT_FILE_DEFINITION } from './decrypt-file.definition';

@Component({
  selector: 'fx-feat-decrypt-file',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class DecryptFileComponent {
  readonly definition = DECRYPT_FILE_DEFINITION;
}
