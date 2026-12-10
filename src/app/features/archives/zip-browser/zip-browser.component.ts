import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { ZIP_BROWSER_DEFINITION } from './zip-browser.definition';

@Component({
  selector: 'fx-feat-zip-browser',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ZipBrowserComponent {
  readonly definition = ZIP_BROWSER_DEFINITION;
}
