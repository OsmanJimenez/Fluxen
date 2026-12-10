import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PHOTO_EDITOR_DEFINITION } from './photo-editor.definition';

@Component({
  selector: 'fx-feat-photo-editor',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PhotoEditorComponent {
  readonly definition = PHOTO_EDITOR_DEFINITION;
}
