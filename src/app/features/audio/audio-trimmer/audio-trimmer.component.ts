import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_TRIMMER_DEFINITION } from './audio-trimmer.definition';

@Component({
  selector: 'fx-feat-audio-trimmer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioTrimmerComponent {
  readonly definition = AUDIO_TRIMMER_DEFINITION;
}
