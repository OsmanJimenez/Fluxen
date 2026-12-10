import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGES_TO_PDF_DEFINITION } from './images-to-pdf.definition';

@Component({
  selector: 'fx-feat-images-to-pdf',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImagesToPdfComponent {
  readonly definition = IMAGES_TO_PDF_DEFINITION;
}
