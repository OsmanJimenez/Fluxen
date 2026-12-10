import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TextTransformWorkspaceComponent } from '../../../workspace/archetypes/text-transform-workspace.component';
import { TSV_TO_CSV_DEFINITION } from './tsv-to-csv.definition';

@Component({
  selector: 'fx-feat-tsv-to-csv',
  standalone: true,
  imports: [FeaturePageShellComponent, TextTransformWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-feature-page-shell [definition]="definition"><fx-text-transform-workspace [tool]="definition" /></fx-feature-page-shell>`,
})
export class TsvToCsvComponent {
  readonly definition = TSV_TO_CSV_DEFINITION;
}
