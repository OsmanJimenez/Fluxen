import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { VIDEO_EXTRACT_AUDIO_DEFINITION } from './video-extract-audio.definition';

@Component({
  selector: 'fx-feat-video-extract-audio',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class VideoExtractAudioComponent {
  readonly definition = VIDEO_EXTRACT_AUDIO_DEFINITION;
}
