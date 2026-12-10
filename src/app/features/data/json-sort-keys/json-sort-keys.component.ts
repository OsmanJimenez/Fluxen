import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_SORT_KEYS_DEFINITION } from './json-sort-keys.definition';
import { sortJsonKeys } from './json-sort-keys.logic';

@Component({
  selector: 'fx-feat-json-sort-keys',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-sort-keys.component.html',
  styleUrl: './json-sort-keys.component.scss',
})
export class JsonSortKeysComponent {
  readonly definition = JSON_SORT_KEYS_DEFINITION;
  readonly raw = signal('{\n  "zeta": 1,\n  "alpha": { "d": 4, "b": 2 },\n  "beta": 3\n}');
  readonly descending = signal(false);
  readonly state = computed(() => {
    try { return { output: sortJsonKeys(this.raw(), this.descending()), error: null }; }
    catch (err) { return { output: '', error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
}
