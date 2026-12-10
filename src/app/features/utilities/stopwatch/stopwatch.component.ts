import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AudioSynthRecorderWorkspaceComponent } from '../../../workspace/archetypes/audio-synth-recorder-workspace.component';
import { STOPWATCH_DEFINITION } from './stopwatch.definition';

@Component({
  selector: 'fx-feat-stopwatch',
  standalone: true,
  imports: [FeaturePageShellComponent, AudioSynthRecorderWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-audio-synth-recorder-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class StopwatchComponent {
  readonly definition = STOPWATCH_DEFINITION;
}
