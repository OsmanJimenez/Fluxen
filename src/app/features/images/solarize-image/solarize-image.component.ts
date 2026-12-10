import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { SOLARIZE_IMAGE_DEFINITION } from './solarize-image.definition';

@Component({
  selector: 'fx-feat-solarize-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class SolarizeImageComponent {
  readonly definition = SOLARIZE_IMAGE_DEFINITION;
}
