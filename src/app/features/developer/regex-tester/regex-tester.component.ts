import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REGEX_TESTER_DEFINITION } from './regex-tester.definition';
import { testRegex } from './regex-tester.logic';
@Component({
  selector: 'fx-regex-tester',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './regex-tester.component.html',
  styleUrl: './regex-tester.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegexTesterComponent {
  readonly def = REGEX_TESTER_DEFINITION;
  readonly pattern = signal('(\\w+)@([\\w.-]+)');
  readonly flags = signal('gi');
  readonly text = signal('Contact: ada@fluxen.dev or team@orbit.dev');
  readonly res = computed(() => testRegex(this.pattern(), this.flags(), this.text()));
}
