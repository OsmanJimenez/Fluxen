import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_INSPECTOR_DEFINITION } from './audio-inspector.definition';

@Component({
  selector: 'fx-feat-audio-inspector',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioInspectorComponent {
  readonly definition = AUDIO_INSPECTOR_DEFINITION;
}
