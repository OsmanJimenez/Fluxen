import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { COLOR_TOOLS_DEFINITION } from './color-tools.definition';
import { convertHexColor } from './color-tools.logic';
@Component({
  selector: 'fx-color-tools',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './color-tools.component.html',
  styleUrl: './color-tools.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorToolsComponent {
  readonly def = COLOR_TOOLS_DEFINITION;
  readonly hex = signal('#3B82F6');
  readonly color = computed(() => convertHexColor(this.hex()));
}
