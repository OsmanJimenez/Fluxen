import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { IMAGE_FILTERS_DEFINITION } from './image-filters.definition';

@Component({
  selector: 'fx-feat-image-filters',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ImageFiltersComponent {
  readonly definition = IMAGE_FILTERS_DEFINITION;
}
