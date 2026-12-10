import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REGEX_MATCH_EXTRACTOR_DEFINITION } from './regex-match-extractor.definition';
import { extractRegexMatches } from './regex-match-extractor.logic';
@Component({
  selector: 'fx-regex-match-extractor',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './regex-match-extractor.component.html',
  styleUrl: './regex-match-extractor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegexMatchExtractorComponent {
  readonly def = REGEX_MATCH_EXTRACTOR_DEFINITION;
  readonly pattern = signal('#([a-zA-Z0-9_]+)');
  readonly flags = signal('g');
  readonly text = signal('Tags: #angular #fluxen #typescript');
  readonly res = computed(() => extractRegexMatches(this.text(), this.pattern(), this.flags()));
  readonly output = computed(() => this.res().matches.join('\n'));
}
