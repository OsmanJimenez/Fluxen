import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { FAVICON_GENERATOR_DEFINITION } from './favicon-generator.definition';

@Component({
  selector: 'fx-feat-favicon-generator',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class FaviconGeneratorComponent {
  readonly definition = FAVICON_GENERATOR_DEFINITION;
}
