import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_TO_BASE64_DEFINITION } from './image-to-base64.definition';

@Component({
  selector: 'fx-feat-image-to-base64',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageToBase64Component {
  readonly definition = IMAGE_TO_BASE64_DEFINITION;
}
