import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToolWorkspaceComponent } from '../../../workspace/tool-workspace.component';
import { COLOR_EXTRACTOR_DEFINITION } from './color-extractor.definition';

@Component({
  selector: 'fx-feat-color-extractor',
  standalone: true,
  imports: [ToolWorkspaceComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<fx-tool-workspace [toolIdOverride]="definition.id" />`,
})
export class ColorExtractorComponent {
  readonly definition = COLOR_EXTRACTOR_DEFINITION;
}
