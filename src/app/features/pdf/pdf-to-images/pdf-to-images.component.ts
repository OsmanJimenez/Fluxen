import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_TO_IMAGES_DEFINITION } from './pdf-to-images.definition';

@Component({
  selector: 'fx-feat-pdf-to-images',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfToImagesComponent {
  readonly definition = PDF_TO_IMAGES_DEFINITION;
}
