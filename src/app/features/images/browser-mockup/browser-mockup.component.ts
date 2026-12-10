import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BROWSER_MOCKUP_DEFINITION } from './browser-mockup.definition';

@Component({
  selector: 'fx-feat-browser-mockup',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BrowserMockupComponent {
  readonly definition = BROWSER_MOCKUP_DEFINITION;
}
