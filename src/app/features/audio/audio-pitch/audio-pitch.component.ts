import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_PITCH_DEFINITION } from './audio-pitch.definition';

@Component({
  selector: 'fx-feat-audio-pitch',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioPitchComponent {
  readonly definition = AUDIO_PITCH_DEFINITION;
}
