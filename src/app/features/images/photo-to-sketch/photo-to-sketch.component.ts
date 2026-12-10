import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PHOTO_TO_SKETCH_DEFINITION } from './photo-to-sketch.definition';

@Component({
  selector: 'fx-feat-photo-to-sketch',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PhotoToSketchComponent {
  readonly definition = PHOTO_TO_SKETCH_DEFINITION;
}
