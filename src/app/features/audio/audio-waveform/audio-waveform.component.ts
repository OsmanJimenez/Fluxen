import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_WAVEFORM_DEFINITION } from './audio-waveform.definition';

@Component({
  selector: 'fx-feat-audio-waveform',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioWaveformComponent {
  readonly definition = AUDIO_WAVEFORM_DEFINITION;
}
