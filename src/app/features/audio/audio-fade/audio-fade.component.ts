import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_FADE_DEFINITION } from './audio-fade.definition';

@Component({
  selector: 'fx-feat-audio-fade',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioFadeComponent {
  readonly definition = AUDIO_FADE_DEFINITION;
}
