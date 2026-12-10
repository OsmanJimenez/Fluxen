import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { REVERSE_AUDIO_DEFINITION } from './reverse-audio.definition';

@Component({
  selector: 'fx-feat-reverse-audio',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ReverseAudioComponent {
  readonly definition = REVERSE_AUDIO_DEFINITION;
}
