import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { EMBOSS_IMAGE_DEFINITION } from './emboss-image.definition';

@Component({
  selector: 'fx-feat-emboss-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class EmbossImageComponent {
  readonly definition = EMBOSS_IMAGE_DEFINITION;
}
