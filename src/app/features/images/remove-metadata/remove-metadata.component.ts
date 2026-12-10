import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { REMOVE_METADATA_DEFINITION } from './remove-metadata.definition';

@Component({
  selector: 'fx-feat-remove-metadata',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class RemoveMetadataComponent {
  readonly definition = REMOVE_METADATA_DEFINITION;
}
