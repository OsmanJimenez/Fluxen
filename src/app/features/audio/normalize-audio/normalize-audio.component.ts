import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { NORMALIZE_AUDIO_DEFINITION } from './normalize-audio.definition';

@Component({
  selector: 'fx-feat-normalize-audio',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class NormalizeAudioComponent {
  readonly definition = NORMALIZE_AUDIO_DEFINITION;
}
