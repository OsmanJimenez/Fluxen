import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_UNFLATTEN_DEFINITION } from './json-unflatten.definition';
import { unflattenJsonObject } from './json-unflatten.logic';

@Component({
  selector: 'fx-feat-json-unflatten',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-unflatten.component.html',
  styleUrl: './json-unflatten.component.scss',
})
export class JsonUnflattenComponent {
  readonly definition = JSON_UNFLATTEN_DEFINITION;
  readonly raw = signal('{\n  "user.name": "Ana",\n  "user.address.city": "Madrid",\n  "tags.0": "angular",\n  "tags.1": "pwa"\n}');
  readonly delimiter = signal('.');
  readonly state = computed(() => {
    try { return { output: unflattenJsonObject(this.raw(), this.delimiter() || '.'), error: null }; }
    catch (err) { return { output: '', error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
  onDelim(e: Event): void { this.delimiter.set((e.target as HTMLInputElement).value); }
}
