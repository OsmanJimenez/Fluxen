import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_FLATTEN_DEFINITION } from './json-flatten.definition';
import { flattenJsonObject } from './json-flatten.logic';

@Component({
  selector: 'fx-feat-json-flatten',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-flatten.component.html',
  styleUrl: './json-flatten.component.scss',
})
export class JsonFlattenComponent {
  readonly definition = JSON_FLATTEN_DEFINITION;
  readonly raw = signal('{\n  "user": { "name": "Ana", "address": { "city": "Madrid" } },\n  "tags": ["angular", "pwa"]\n}');
  readonly delimiter = signal('.');
  readonly state = computed(() => {
    try { return { output: flattenJsonObject(this.raw(), this.delimiter() || '.'), error: null }; }
    catch (err) { return { output: '', error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
  onDelim(e: Event): void { this.delimiter.set((e.target as HTMLInputElement).value); }
}
