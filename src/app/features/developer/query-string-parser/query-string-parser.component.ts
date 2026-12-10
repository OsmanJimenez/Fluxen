import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { QUERY_STRING_PARSER_DEFINITION } from './query-string-parser.definition';
import { parseQueryString } from './query-string-parser.logic';
@Component({
  selector: 'fx-query-string-parser',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './query-string-parser.component.html',
  styleUrl: './query-string-parser.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QueryStringParserComponent {
  readonly def = QUERY_STRING_PARSER_DEFINITION;
  readonly input = signal('https://example.com/path?utm_source=docs&q=hello%20world&tag=a&tag=b');
  readonly rows = computed(() => parseQueryString(this.input()));
  readonly asJson = computed(() => JSON.stringify(this.rows(), null, 2));
}
