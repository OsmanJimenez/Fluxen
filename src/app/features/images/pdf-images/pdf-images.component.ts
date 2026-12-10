import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { PDF_IMAGES_DEFINITION } from './pdf-images.definition';

@Component({
  selector: 'fx-feat-pdf-images',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class PdfImagesComponent {
  readonly definition = PDF_IMAGES_DEFINITION;
}
