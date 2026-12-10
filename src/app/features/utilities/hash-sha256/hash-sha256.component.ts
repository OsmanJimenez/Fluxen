import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { HASH_SHA256_DEFINITION } from './hash-sha256.definition';

@Component({
  selector: 'fx-feat-hash-sha256',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class HashSha256Component {
  readonly definition = HASH_SHA256_DEFINITION;
}
