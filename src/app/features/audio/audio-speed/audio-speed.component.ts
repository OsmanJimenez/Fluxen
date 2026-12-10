import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_SPEED_DEFINITION } from './audio-speed.definition';

@Component({
  selector: 'fx-feat-audio-speed',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioSpeedComponent {
  readonly definition = AUDIO_SPEED_DEFINITION;
}
