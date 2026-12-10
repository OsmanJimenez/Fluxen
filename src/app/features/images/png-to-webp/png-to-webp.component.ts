import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PNG_TO_WEBP_DEFINITION } from './png-to-webp.definition';

@Component({
  selector: 'fx-feat-png-to-webp',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PngToWebpComponent {
  readonly definition = PNG_TO_WEBP_DEFINITION;
}
