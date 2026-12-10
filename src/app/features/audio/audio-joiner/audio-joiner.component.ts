import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_JOINER_DEFINITION } from './audio-joiner.definition';

@Component({
  selector: 'fx-feat-audio-joiner',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioJoinerComponent {
  readonly definition = AUDIO_JOINER_DEFINITION;
}
