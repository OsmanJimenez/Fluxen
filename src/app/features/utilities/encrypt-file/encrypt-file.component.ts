import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { ENCRYPT_FILE_DEFINITION } from './encrypt-file.definition';

@Component({
  selector: 'fx-feat-encrypt-file',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class EncryptFileComponent {
  readonly definition = ENCRYPT_FILE_DEFINITION;
}
