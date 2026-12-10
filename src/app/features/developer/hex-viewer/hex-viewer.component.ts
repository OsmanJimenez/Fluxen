import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { HEX_VIEWER_DEFINITION } from './hex-viewer.definition';

@Component({
  selector: 'fx-feat-hex-viewer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class HexViewerComponent {
  readonly definition = HEX_VIEWER_DEFINITION;
}
