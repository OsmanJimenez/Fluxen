import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { AUDIO_CONVERT_DEFINITION } from './audio-convert.definition';

@Component({
  selector: 'fx-feat-audio-convert',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AudioConvertComponent {
  readonly definition = AUDIO_CONVERT_DEFINITION;
}
