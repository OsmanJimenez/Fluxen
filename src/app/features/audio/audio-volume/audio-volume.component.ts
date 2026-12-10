import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_VOLUME_DEFINITION } from './audio-volume.definition';

@Component({
  selector: 'fx-feat-audio-volume',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioVolumeComponent {
  readonly definition = AUDIO_VOLUME_DEFINITION;
}
