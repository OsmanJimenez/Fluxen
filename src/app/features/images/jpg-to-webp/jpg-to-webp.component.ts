import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { JPG_TO_WEBP_DEFINITION } from './jpg-to-webp.definition';

@Component({
  selector: 'fx-feat-jpg-to-webp',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class JpgToWebpComponent {
  readonly definition = JPG_TO_WEBP_DEFINITION;
}
