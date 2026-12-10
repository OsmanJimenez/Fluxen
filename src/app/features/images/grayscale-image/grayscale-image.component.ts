import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { GRAYSCALE_IMAGE_DEFINITION } from './grayscale-image.definition';

@Component({
  selector: 'fx-feat-grayscale-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class GrayscaleImageComponent {
  readonly definition = GRAYSCALE_IMAGE_DEFINITION;
}
