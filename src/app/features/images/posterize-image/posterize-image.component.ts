import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { POSTERIZE_IMAGE_DEFINITION } from './posterize-image.definition';

@Component({
  selector: 'fx-feat-posterize-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PosterizeImageComponent {
  readonly definition = POSTERIZE_IMAGE_DEFINITION;
}
