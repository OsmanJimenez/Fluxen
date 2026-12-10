import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_EFFECTS_DEFINITION } from './image-effects.definition';

@Component({
  selector: 'fx-feat-image-effects',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageEffectsComponent {
  readonly definition = IMAGE_EFFECTS_DEFINITION;
}
