import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_REMOVE_METADATA_DEFINITION } from './pdf-remove-metadata.definition';

@Component({
  selector: 'fx-feat-pdf-remove-metadata',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfRemoveMetadataComponent {
  readonly definition = PDF_REMOVE_METADATA_DEFINITION;
}
