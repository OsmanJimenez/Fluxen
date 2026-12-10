import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PdfSessionWorkspaceComponent } from '../../../workspace/archetypes/pdf-session-workspace.component';
import { PDF_VIEWER_DEFINITION } from './pdf-viewer.definition';

@Component({
  selector: 'fx-feat-pdf-viewer',
  standalone: true,
  imports: [FeaturePageShellComponent, PdfSessionWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-pdf-session-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class PdfViewerComponent {
  readonly definition = PDF_VIEWER_DEFINITION;
}
