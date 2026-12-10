import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PdfSessionWorkspaceComponent } from '../../../workspace/archetypes/pdf-session-workspace.component';
import { PDF_SCREENSHOT_DEFINITION } from './pdf-screenshot.definition';

@Component({
  selector: 'fx-feat-pdf-screenshot',
  standalone: true,
  imports: [FeaturePageShellComponent, PdfSessionWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-pdf-session-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class PdfScreenshotComponent {
  readonly definition = PDF_SCREENSHOT_DEFINITION;
}
