import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SCREENSHOT_STITCH_VERTICAL_DEFINITION } from './screenshot-stitch-vertical.definition';

@Component({
  selector: 'fx-feat-screenshot-stitch-vertical',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ScreenshotStitchVerticalComponent {
  readonly definition = SCREENSHOT_STITCH_VERTICAL_DEFINITION;
}
