import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { BLUR_IMAGE_DEFINITION } from './blur-image.definition';

@Component({
  selector: 'fx-feat-blur-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class BlurImageComponent {
  readonly definition = BLUR_IMAGE_DEFINITION;
}
