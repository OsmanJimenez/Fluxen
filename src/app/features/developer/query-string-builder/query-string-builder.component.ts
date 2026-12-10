import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { QUERY_STRING_BUILDER_DEFINITION } from './query-string-builder.definition';
import { buildQueryString } from './query-string-builder.logic';
@Component({
  selector: 'fx-query-string-builder',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './query-string-builder.component.html',
  styleUrl: './query-string-builder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QueryStringBuilderComponent {
  readonly def = QUERY_STRING_BUILDER_DEFINITION;
  readonly baseUrl = signal('https://api.example.com/search');
  readonly pairs = signal('q=angular signals\npage=1\nsort=desc');
  readonly result = computed(() => buildQueryString(this.baseUrl(), this.pairs()));
}
