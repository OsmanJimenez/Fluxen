import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_SPECTROGRAM_DEFINITION } from './audio-spectrogram.definition';

@Component({
  selector: 'fx-feat-audio-spectrogram',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioSpectrogramComponent {
  readonly definition = AUDIO_SPECTROGRAM_DEFINITION;
}
