import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AudioSynthRecorderWorkspaceComponent } from '../../../workspace/archetypes/audio-synth-recorder-workspace.component';
import { VOICE_RECORDER_DEFINITION } from './voice-recorder.definition';

@Component({
  selector: 'fx-feat-voice-recorder',
  standalone: true,
  imports: [FeaturePageShellComponent, AudioSynthRecorderWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-audio-synth-recorder-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class VoiceRecorderComponent {
  readonly definition = VOICE_RECORDER_DEFINITION;
}
