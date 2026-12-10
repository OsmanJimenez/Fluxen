import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_INSPECTOR_DEFINITION } from './video-inspector.definition';

@Component({
  selector: 'fx-feat-video-inspector',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoInspectorComponent {
  readonly definition = VIDEO_INSPECTOR_DEFINITION;
}
