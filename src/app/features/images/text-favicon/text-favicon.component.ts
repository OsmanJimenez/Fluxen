import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { TEXT_FAVICON_DEFINITION } from './text-favicon.definition';

@Component({
  selector: 'fx-feat-text-favicon',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class TextFaviconComponent {
  readonly definition = TEXT_FAVICON_DEFINITION;
}
