import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PLACEHOLDER_IMAGE_DEFINITION } from './placeholder-image.definition';

@Component({
  selector: 'fx-feat-placeholder-image',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PlaceholderImageComponent {
  readonly definition = PLACEHOLDER_IMAGE_DEFINITION;
}
