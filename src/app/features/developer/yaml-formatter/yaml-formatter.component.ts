import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { YAML_FORMATTER_DEFINITION } from './yaml-formatter.definition';
import { formatYamlAndJson } from './yaml-formatter.logic';
@Component({
  selector: 'fx-yaml-formatter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './yaml-formatter.component.html',
  styleUrl: './yaml-formatter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YamlFormatterComponent {
  readonly def = YAML_FORMATTER_DEFINITION;
  readonly input = signal('name: Fluxen\nversion: 2\nlocalOnly: true');
  readonly res = computed(() => formatYamlAndJson(this.input()));
}
