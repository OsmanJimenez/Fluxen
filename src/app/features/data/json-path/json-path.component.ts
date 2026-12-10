import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_PATH_DEFINITION } from './json-path.definition';
import { evaluateJsonPath } from './json-path.logic';

@Component({
  selector: 'fx-feat-json-path',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-path.component.html',
  styleUrl: './json-path.component.scss',
})
export class JsonPathComponent {
  readonly definition = JSON_PATH_DEFINITION;
  readonly raw = signal('{\n  "store": {\n    "book": [\n      { "title": "Clean Code", "price": 32 },\n      { "title": "DDIA", "price": 45 }\n    ]\n  }\n}');
  readonly expr = signal('$.store.book[*].title');

  readonly state = computed(() => {
    try {
      const matches = evaluateJsonPath(this.raw(), this.expr());
      return { count: matches.length, output: JSON.stringify(matches, null, 2), error: null };
    } catch (err) {
      return { count: 0, output: '', error: err instanceof Error ? err.message : 'Error en JSONPath.' };
    }
  });

  onJson(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
  onExpr(e: Event): void { this.expr.set((e.target as HTMLInputElement).value); }
}
