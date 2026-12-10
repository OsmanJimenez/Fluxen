import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { APP_ICON_GENERATOR_DEFINITION } from './app-icon-generator.definition';

@Component({
  selector: 'fx-feat-app-icon-generator',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class AppIconGeneratorComponent {
  readonly definition = APP_ICON_GENERATOR_DEFINITION;
}
