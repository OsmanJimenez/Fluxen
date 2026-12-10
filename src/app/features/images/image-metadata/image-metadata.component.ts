import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_METADATA_DEFINITION } from './image-metadata.definition';

@Component({
  selector: 'fx-feat-image-metadata',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageMetadataComponent {
  readonly definition = IMAGE_METADATA_DEFINITION;
}
