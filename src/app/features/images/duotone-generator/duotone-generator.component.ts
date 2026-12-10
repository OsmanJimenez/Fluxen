import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { DUOTONE_GENERATOR_DEFINITION } from './duotone-generator.definition';

@Component({
  selector: 'fx-feat-duotone-generator',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class DuotoneGeneratorComponent {
  readonly definition = DUOTONE_GENERATOR_DEFINITION;
}
