import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REGEX_ESCAPE_DEFINITION } from './regex-escape.definition';
import { escapeRegexLiteral } from './regex-escape.logic';
@Component({
  selector: 'fx-regex-escape',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './regex-escape.component.html',
  styleUrl: './regex-escape.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegexEscapeComponent {
  readonly def = REGEX_ESCAPE_DEFINITION;
  readonly input = signal('price is $19.99 (USD) [v2]?');
  readonly escaped = computed(() => escapeRegexLiteral(this.input()));
}
