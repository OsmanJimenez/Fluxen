import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_TEMPO_DEFINITION } from './audio-tempo.definition';

@Component({
  selector: 'fx-feat-audio-tempo',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioTempoComponent {
  readonly definition = AUDIO_TEMPO_DEFINITION;
}
