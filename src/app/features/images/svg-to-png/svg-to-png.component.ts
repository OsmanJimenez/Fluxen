import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SVG_TO_PNG_DEFINITION } from './svg-to-png.definition';

@Component({
  selector: 'fx-feat-svg-to-png',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class SvgToPngComponent {
  readonly definition = SVG_TO_PNG_DEFINITION;
}
