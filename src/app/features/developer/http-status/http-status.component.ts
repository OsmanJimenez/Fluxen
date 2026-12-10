import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TextTransformWorkspaceComponent } from '../../../workspace/archetypes/text-transform-workspace.component';
import { HTTP_STATUS_DEFINITION } from './http-status.definition';

@Component({
  selector: 'fx-feat-http-status',
  standalone: true,
  imports: [FeaturePageShellComponent, TextTransformWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-text-transform-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class HttpStatusComponent {
  readonly definition = HTTP_STATUS_DEFINITION;
}
