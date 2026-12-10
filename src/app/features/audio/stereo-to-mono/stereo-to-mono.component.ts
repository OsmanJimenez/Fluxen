import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { STEREO_TO_MONO_DEFINITION } from './stereo-to-mono.definition';

@Component({
  selector: 'fx-feat-stereo-to-mono',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class StereoToMonoComponent {
  readonly definition = STEREO_TO_MONO_DEFINITION;
}
