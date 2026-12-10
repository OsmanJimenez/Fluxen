import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SCREENSHOT_STITCH_HORIZONTAL_DEFINITION } from './screenshot-stitch-horizontal.definition';

@Component({
  selector: 'fx-feat-screenshot-stitch-horizontal',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ScreenshotStitchHorizontalComponent {
  readonly definition = SCREENSHOT_STITCH_HORIZONTAL_DEFINITION;
}
