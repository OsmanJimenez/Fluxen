import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REGEX_SPLITTER_DEFINITION } from './regex-splitter.definition';
import { splitByRegex } from './regex-splitter.logic';
@Component({
  selector: 'fx-regex-splitter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './regex-splitter.component.html',
  styleUrl: './regex-splitter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegexSplitterComponent {
  readonly def = REGEX_SPLITTER_DEFINITION;
  readonly pattern = signal('[,;|\\s]+');
  readonly text = signal('alpha, beta; gamma | delta');
  readonly res = computed(() => splitByRegex(this.text(), this.pattern()));
  readonly output = computed(() => this.res().parts.join('\n'));
}
