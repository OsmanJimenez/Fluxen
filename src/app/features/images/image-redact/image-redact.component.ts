import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_REDACT_DEFINITION } from './image-redact.definition';

@Component({
  selector: 'fx-feat-image-redact',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageRedactComponent {
  readonly definition = IMAGE_REDACT_DEFINITION;
}
