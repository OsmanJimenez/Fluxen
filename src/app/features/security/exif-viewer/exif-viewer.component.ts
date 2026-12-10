import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { EXIF_VIEWER_DEFINITION } from './exif-viewer.definition';

@Component({
  selector: 'fx-feat-exif-viewer',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ExifViewerComponent {
  readonly definition = EXIF_VIEWER_DEFINITION;
}
