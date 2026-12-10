import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AudioSynthRecorderWorkspaceComponent } from '../../../workspace/archetypes/audio-synth-recorder-workspace.component';
import { SCREEN_RECORDER_DEFINITION } from './screen-recorder.definition';

@Component({
  selector: 'fx-feat-screen-recorder',
  standalone: true,
  imports: [FeaturePageShellComponent, AudioSynthRecorderWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-audio-synth-recorder-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class ScreenRecorderComponent {
  readonly definition = SCREEN_RECORDER_DEFINITION;
}
