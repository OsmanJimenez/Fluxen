import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { HALFTONE_GENERATOR_DEFINITION } from './halftone-generator.definition';

@Component({
  selector: 'fx-feat-halftone-generator',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class HalftoneGeneratorComponent {
  readonly definition = HALFTONE_GENERATOR_DEFINITION;
}
