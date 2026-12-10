import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { INVERT_IMAGE_DEFINITION } from './invert-image.definition';

@Component({
  selector: 'fx-feat-invert-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class InvertImageComponent {
  readonly definition = INVERT_IMAGE_DEFINITION;
}
