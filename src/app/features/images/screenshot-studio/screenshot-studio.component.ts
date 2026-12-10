import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SCREENSHOT_STUDIO_DEFINITION } from './screenshot-studio.definition';

@Component({
  selector: 'fx-feat-screenshot-studio',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ScreenshotStudioComponent {
  readonly definition = SCREENSHOT_STUDIO_DEFINITION;
}
